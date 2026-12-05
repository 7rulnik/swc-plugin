//! Shared harness: runs the Effector visitor on a source string, optionally
//! modelling an earlier transform that removes or renames nodes.
#![allow(dead_code)]

use std::{collections::HashSet, io};

use effector_swc_plugin::{Config, VisitorMeta, effector};
use swc_core::{
    common::{
        DUMMY_SP, FileName, GLOBALS, Globals, Mark, SourceMap, Span,
        errors::{HANDLER, Handler},
        sync::Lrc,
    },
    ecma::{
        ast::*,
        parser::{Parser, StringInput, Syntax, lexer::Lexer},
        transforms::base::resolver,
        visit::{Visit, VisitMut, VisitMutWith, VisitWith},
    },
};

pub const STORES: &str = r#"
import { createStore } from 'effector';
export function CounterA() {
    const $value = createStore(1);
    return $value;
}
export function CounterB() {
    const $value = createStore(2);
    return $value;
}
"#;

pub const FACTORIES: &str = r#"
import { createCounter } from './counter';
export function CounterA() {
    const counter = createCounter(1);
    return counter;
}
export function CounterB() {
    const counter = createCounter(2);
    return counter;
}
"#;

// Remove positions in function bodies, while preserving import bindings and
// syntax contexts established by resolver. This models synthesized body nodes;
// it deliberately does not implement or invoke React Compiler itself.
pub struct SynthesizedBodies;
pub struct ClearSpans;

impl VisitMut for ClearSpans {
    fn visit_mut_span(&mut self, span: &mut Span) {
        *span = DUMMY_SP;
    }
}

impl VisitMut for SynthesizedBodies {
    fn visit_mut_function(&mut self, node: &mut Function) {
        node.body.visit_mut_with(&mut ClearSpans);
    }
}

#[derive(Default)]
pub struct Sids(pub Vec<String>);

impl Visit for Sids {
    fn visit_key_value_prop(&mut self, node: &KeyValueProp) {
        if let PropName::Ident(key) = &node.key
            && key.sym == *"sid"
            && let Expr::Lit(Lit::Str(value)) = &*node.value
        {
            self.0.push(value.value.to_string_lossy().into_owned());
        }
        node.visit_children_with(self);
    }
}

pub struct RenameUnits;

impl VisitMut for RenameUnits {
    fn visit_mut_ident(&mut self, ident: &mut Ident) {
        if matches!(ident.sym.as_ref(), "$value" | "counter") {
            ident.sym = "t0".into();
        }
    }
}

pub fn transform_sids(source: &str, synthesized: bool) -> Vec<String> {
    transform_config(source, synthesized, false, 0, serde_json::json!({})).0
}

pub fn transform_config(
    source: &str,
    synthesized: bool,
    rename: bool,
    padding: usize,
    mut options: serde_json::Value,
) -> (Vec<String>, bool) {
    GLOBALS.set(&Globals::new(), || {
        let cm: Lrc<SourceMap> = Default::default();
        if padding > 0 {
            cm.new_source_file(
                FileName::Custom("previous.js".into()).into(),
                " ".repeat(padding),
            );
        }
        let file = cm.new_source_file(
            FileName::Custom("components.js".into()).into(),
            source.to_owned(),
        );
        let lexer = Lexer::new(
            Syntax::Es(Default::default()),
            EsVersion::EsNext,
            StringInput::from(&*file),
            None,
        );
        let mut parser = Parser::new_from(lexer);
        let mut program = Program::Module(parser.parse_module().expect("valid fixture"));
        assert!(parser.take_errors().is_empty());
        program.mutate(resolver(Mark::new(), Mark::new(), false));

        if synthesized {
            program.visit_mut_with(&mut SynthesizedBodies);
        }

        if rename {
            program.visit_mut_with(&mut RenameUnits);
        }
        options["hmr"] = false.into();
        options["factories"] = serde_json::json!(["./counter"]);
        let config: Config = serde_json::from_value(options).unwrap();
        let handler =
            Handler::with_emitter_writer(Box::new(io::sink()), Some(cm.clone()));
        HANDLER.set(&handler, || {
            program.visit_mut_with(&mut effector(VisitorMeta {
                file:   "components.js".into(),
                config: config.into(),
                mapper: cm,
                state:  Default::default(),
            }));
        });

        let mut sids = Sids::default();
        program.visit_with(&mut sids);
        (sids.0, handler.has_errors())
    })
}

pub fn assert_distinct(sids: &[String]) {
    assert_eq!(sids.len(), 2, "both calls must receive a SID");
    assert_eq!(
        sids.iter().collect::<HashSet<_>>().len(),
        sids.len(),
        "distinct calls in separate components must not share a SID: {sids:?}"
    );
}
