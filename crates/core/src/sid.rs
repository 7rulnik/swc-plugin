use radix_fmt::radix_36;

pub(crate) struct StableIdentifer<'a> {
    pub name:   &'a str,
    pub file:   &'a str,
    pub line:   usize,
    pub column: usize,

    pub debug: bool,
}

impl StableIdentifer<'_> {
    pub(crate) fn to_sid(&self) -> String {
        let file = self.file;
        let name = self.name;

        let id = format!("{} {} [{}, {}]", name, file, self.line, self.column);
        let hash = hash(id.as_bytes()) >> 24; // Shorten the hash

        if self.debug {
            format!("{hashed}:{file}:{name}", hashed = radix_36(hash))
        } else {
            radix_36(hash).to_string()
        }
    }
}

/// The hash that the published plugin gives a SID's string: what
/// `RandomState::with_seeds(0xD3ADB33F, 0xF00DBABE, 0xCAF3BAB3, 0x8BADF00D)
/// .hash_one(id)` from ahash 0.8.12 returns in Wasm built with a nightly
/// compiler.
///
/// ahash returns other hashes elsewhere: with a 128-bit multiply on 64-bit
/// targets, with AES where the CPU has it, without specializing `String` on
/// a stable compiler, and in other versions (0.8.17 changes the algorithm).
/// So its fallback path for Wasm is written out here, which gives the same
/// SIDs on every target, with every compiler.
fn hash(input: &[u8]) -> u64 {
    const MULTIPLE: u64 = 6364136223846793005;
    const ROT: u32 = 23;
    const SEEDS: [u64; 4] = [0xD3ADB33F, 0xF00DBABE, 0xCAF3BAB3, 0x8BADF00D];
    const PI2: [u64; 4] = [
        0x4528_21e6_38d0_1377,
        0xbe54_66cf_34e9_0c6c,
        0xc0ac_29b7_c97c_50dd,
        0x3f84_d5b5_b547_0917,
    ];

    // `RandomState::with_seeds`, then `AHasher::from_random_state`.
    let mut pad = SEEDS[0] ^ PI2[0];
    let mut buffer = SEEDS[1] ^ PI2[1];
    let keys = [SEEDS[2] ^ PI2[2], SEEDS[3] ^ PI2[3]];

    let large_update = |buffer: u64, [low, high]: [u64; 2]| {
        let combined = folded_multiply(low ^ keys[0], high ^ keys[1]);
        (buffer.wrapping_add(pad) ^ combined).rotate_left(ROT)
    };

    let length = input.len();

    // `AHasherStr::write`, which hashing a `String` comes down to.
    if length > 8 {
        buffer = buffer.wrapping_add(length as u64).wrapping_mul(MULTIPLE);

        if length > 16 {
            buffer = large_update(buffer, read_u64x2(&input[length - 16..]));

            let mut data = input;
            while data.len() > 16 {
                buffer = large_update(buffer, read_u64x2(data));
                data = &data[16..];
            }
        } else {
            buffer =
                large_update(buffer, [read_u64(input), read_u64(&input[length - 8..])]);
        }
    } else {
        let [low, high] = read_small(input);
        buffer = folded_multiply(low ^ buffer, high ^ keys[1]);
        pad = pad.wrapping_add(length as u64);
    }

    // `AHasher::finish`.
    let rotation = (buffer & 63) as u32;
    folded_multiply(buffer, pad).rotate_left(rotation)
}

/// ahash's `folded_multiply` where it has no 128-bit multiply.
const fn folded_multiply(s: u64, by: u64) -> u64 {
    let b1 = s.wrapping_mul(by.swap_bytes());
    let b2 = s.swap_bytes().wrapping_mul(!by);
    b1 ^ b2.swap_bytes()
}

fn read_u64(data: &[u8]) -> u64 {
    u64::from_le_bytes(data[..8].try_into().unwrap())
}

fn read_u64x2(data: &[u8]) -> [u64; 2] {
    [read_u64(data), read_u64(&data[8..])]
}

fn read_u32(data: &[u8]) -> u64 {
    u32::from_le_bytes(data[..4].try_into().unwrap()).into()
}

fn read_u16(data: &[u8]) -> u64 {
    u16::from_le_bytes(data[..2].try_into().unwrap()).into()
}

/// ahash's `read_small`, for at most 8 bytes.
fn read_small(data: &[u8]) -> [u64; 2] {
    match data.len() {
        0 => [0, 0],
        1 => [data[0].into(), data[0].into()],
        2..4 => [read_u16(data), data[data.len() - 1].into()],
        _ => [read_u32(data), read_u32(&data[data.len() - 4..])],
    }
}

#[cfg(test)]
mod tests {
    use super::hash;

    /// Strings like the ones SIDs hash, of each length up to 100 bytes but
    /// the ones that end inside a multibyte character.
    fn inputs() -> impl Iterator<Item = String> {
        let text = "$store src/model/counter.ts [12, 34] 漢字 effector ".repeat(3);

        (0..=100)
            .filter(|&length| text.is_char_boundary(length))
            .map(|length| text[..length].to_owned())
            .collect::<Vec<_>>()
            .into_iter()
    }

    // ahash gives the published plugin's hashes only in Wasm, as the
    // nightly-compiled plugin is: `cargo test -p effector-plugin-core
    // --target wasm32-wasip1` from the repository root.
    #[test]
    #[cfg(target_arch = "wasm32")]
    fn matches_ahash_in_wasm() {
        let state = ahash::RandomState::with_seeds(
            0xD3ADB33F, 0xF00DBABE, 0xCAF3BAB3, 0x8BADF00D,
        );

        for input in inputs() {
            assert_eq!(
                hash(input.as_bytes()),
                state.hash_one(input.clone()),
                "{input:?}"
            );
        }
    }

    #[test]
    fn hashes_every_length() {
        let hashes: std::collections::HashSet<_> =
            inputs().map(|input| hash(input.as_bytes())).collect();

        assert_eq!(hashes.len(), inputs().count());
    }
}
