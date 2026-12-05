//! `sidStrategy`: `legacy` hashes the inferred name with the source position;
//! `sourceLocation` ignores names, which earlier transforms may change.

mod common;

use common::*;

#[test]
fn source_location_rejects_synthesized_calls() {
    for source in [STORES, FACTORIES] {
        let (sids, errors) = transform_config(
            source,
            true,
            false,
            0,
            serde_json::json!({"sidStrategy": "sourceLocation"}),
        );
        assert!(errors, "missing positions must report an error");
        assert!(sids.is_empty(), "must not emit fabricated SIDs");
    }
}

#[test]
fn source_location_sids_survive_renaming_including_debug_sids() {
    for source in [STORES, FACTORIES] {
        for debug in [false, true] {
            let options =
                serde_json::json!({"sidStrategy": "sourceLocation", "debugSids": debug});
            let original = transform_config(source, false, false, 0, options.clone());
            let renamed = transform_config(source, false, true, 0, options);
            assert!(!original.1 && !renamed.1);
            assert_distinct(&original.0);
            assert_eq!(
                original.0, renamed.0,
                "names must not change store or factory identity"
            );
        }
    }
}

#[test]
fn explicit_legacy_strategy_matches_default() {
    for source in [STORES, FACTORIES] {
        for debug in [false, true] {
            let default = transform_config(
                source,
                false,
                false,
                0,
                serde_json::json!({"debugSids": debug}),
            );
            let legacy = transform_config(
                source,
                false,
                false,
                0,
                serde_json::json!({"sidStrategy": "legacy", "debugSids": debug}),
            );
            assert_eq!(default, legacy);
        }
    }
}

#[test]
fn source_location_sids_ignore_source_map_offsets() {
    let source = format!("// Привет ✈️ 😀\n{STORES}");
    let options = serde_json::json!({"sidStrategy": "sourceLocation"});
    let first = transform_config(&source, false, false, 0, options.clone());
    let second = transform_config(&source, false, false, 4096, options);
    assert!(!first.1 && !second.1);
    assert_distinct(&first.0);
    assert_eq!(first.0, second.0);
}

#[test]
fn source_location_distinguishes_calls_on_the_same_line() {
    let source = "import {createStore} from 'effector'; const a = createStore(0); const \
                  b = createStore(0);";
    let (sids, errors) = transform_config(
        source,
        false,
        false,
        0,
        serde_json::json!({"sidStrategy": "sourceLocation"}),
    );
    assert!(!errors);
    assert_distinct(&sids);
}
