use ahash::RandomState;
use radix_fmt::radix_36;

use crate::config::SidStrategy;

const STATE: RandomState =
    RandomState::with_seeds(0xD3ADB33F, 0xF00DBABE, 0xCAF3BAB3, 0x8BADF00D);

pub(crate) struct StableIdentifer<'a> {
    pub name:   &'a str,
    pub file:   &'a str,
    pub line:   usize,
    pub column: usize,

    pub debug: bool,
}

impl StableIdentifer<'_> {
    pub(crate) fn to_sid(&self, strategy: SidStrategy) -> String {
        let file = self.file;
        let name = self.name;

        let id = match strategy {
            SidStrategy::Legacy => {
                format!("{} {} [{}, {}]", name, file, self.line, self.column)
            }
            SidStrategy::SourceLocation => {
                format!("{} [{}, {}]", file, self.line, self.column)
            }
        };
        let hash = STATE.hash_one(id) >> 24; // Shorten the hash

        if self.debug {
            match strategy {
                SidStrategy::Legacy => {
                    format!("{hashed}:{file}:{name}", hashed = radix_36(hash))
                }
                SidStrategy::SourceLocation => format!(
                    "{hashed}:{file}:[{},{}]",
                    self.line,
                    self.column,
                    hashed = radix_36(hash)
                ),
            }
        } else {
            radix_36(hash).to_string()
        }
    }
}
