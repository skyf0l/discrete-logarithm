window.BENCHMARK_DATA = {
  "lastUpdate": 1798899466963,
  "repoUrl": "https://github.com/skyf0l/discrete-logarithm",
  "entries": {
    "Instruction counts": [
      {
        "commit": {
          "author": {
            "email": "59019720+skyf0l@users.noreply.github.com",
            "name": "Skyf0l",
            "username": "skyf0l"
          },
          "committer": {
            "email": "59019720+skyf0l@users.noreply.github.com",
            "name": "Skyf0l",
            "username": "skyf0l"
          },
          "distinct": true,
          "id": "5cf3fbd1a89066452f6d520b7f0710b3ca7f4c37",
          "message": "feat(ci): one PR comment with the worst instruction count changes first\n\n  - gungraun-comment.sh: markdown table sorted by change, unchanged benchmarks collapsed\n  - report the results even when the job fails on a regression\n  - build the benchmarks without debug info in CI\n  - bench-lto profile for the wall-clock benchmarks",
          "timestamp": "2026-09-24T19:27:58+04:00",
          "tree_id": "6456314aa0596471e983f55461328ed1bcf22721",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/5cf3fbd1a89066452f6d520b7f0710b3ca7f4c37"
        },
        "date": 1790264047731,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 3238003530,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 2004053350,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 4996647045,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 2992455152,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 1994911641,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 1058570300,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 997664174,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 1021496419,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 997444330,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 997495100,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 31270,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 34739,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 3998983425,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 2001508344,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 1994969482,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 459568627,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 4406355,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 118723518,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 1719807,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 1705613612,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 189535747,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 1398320055,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 212784192,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 1623899704,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 88066730,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 493353182,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "5be443433972e188926ce20290839d4cdcd81538",
          "message": "chore(deps): update rust crate thiserror to v2.0.21",
          "timestamp": "2026-09-25T05:37:13Z",
          "tree_id": "0688e79cce586fc064976a816d7c49693a63b88b",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/5be443433972e188926ce20290839d4cdcd81538"
        },
        "date": 1790315006915,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 3238011496,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 2004054463,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 4996646849,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 2992455141,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 1994911641,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 1058522762,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 997663158,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 1021496420,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 997444331,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 997495156,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 31271,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 34740,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 3998983487,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 2001508345,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 1994969483,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 459568624,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 4406352,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 118723515,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 1719804,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 1705613609,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 189535747,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 1398320055,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 212784192,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 1623899704,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 88069244,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 493298409,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "59019720+skyf0l@users.noreply.github.com",
            "name": "Skyf0l",
            "username": "skyf0l"
          },
          "committer": {
            "email": "59019720+skyf0l@users.noreply.github.com",
            "name": "Skyf0l",
            "username": "skyf0l"
          },
          "distinct": true,
          "id": "550ba413b9449390520fff6f05b6fb326301490c",
          "message": "ci(bench): publish the instruction counts even when a run fails\n\nA benchmark that failed for any reason other than a regression stopped the job before the\nresults were converted, commented and uploaded, so a run that went wrong left nothing to look\nat. Now every step from the conversion on runs unless the workflow was cancelled, a failing\nbench target is recorded and the next one still runs, a baseline that cannot be measured is a\nwarning rather than the end of the run, and the job fails in its last step as before.\n\n- the PR comment carries a warning when the numbers are only what the run managed to measure\n- an empty result set is not pushed to the history charts\n- the job summary keeps the raw output of every bench target, failed or not",
          "timestamp": "2026-09-26T22:15:19+04:00",
          "tree_id": "2e3cffa084f40b00d72a01044414bb31b156e640",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/550ba413b9449390520fff6f05b6fb326301490c"
        },
        "date": 1790446623879,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 24072682,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 518784,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 698622,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 73395,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 18903,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 1159319,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 18705607,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 178355,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 72494,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 736810,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 666278,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 2269405,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 3216,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 16122,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 955603,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 2819,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 2866,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 51212,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 3122273,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 19179,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 512536,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 505018,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 56225,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 17837405,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 3954067,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 6990344,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 3493413,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 50848853,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 16423336,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 25545461,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 38403951,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 40216734,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 128455979,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 176208190,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 667067543,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 15501031,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 27783126,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 24639415,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 70880282,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 204961131,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 409242171,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 1602133135,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 5408477,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 20182023,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 31780339,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 86895091,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 287720163,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "c7da0344b3d103f660ab600a25bb7754d088222e",
          "message": "chore(deps): update rust crate gungraun to v0.20.0",
          "timestamp": "2026-09-26T21:33:11Z",
          "tree_id": "9ee8cb86eb1069ad1eaa4a6425db33c5bd190f31",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/c7da0344b3d103f660ab600a25bb7754d088222e"
        },
        "date": 1790458500832,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "3b529562d40c81293855369e54c40c45851b27e1",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-09-28T05:03:01Z",
          "tree_id": "3737801bf56bca3807c83d02007ed33ac678c5f8",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/3b529562d40c81293855369e54c40c45851b27e1"
        },
        "date": 1790571889871,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "7372d08e3e90fb8b9858b2d0bf5acd9b48cae2b0",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-10-05T05:13:12Z",
          "tree_id": "25acc210b44e5403f351085967953f3e7de17698",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/7372d08e3e90fb8b9858b2d0bf5acd9b48cae2b0"
        },
        "date": 1791177422169,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "5f69a86e846a6e63174c967eef1751a7adb76e5a",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-10-12T06:25:49Z",
          "tree_id": "8371bcc4f2a0e909195e88491726d5fce794adc7",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/5f69a86e846a6e63174c967eef1751a7adb76e5a"
        },
        "date": 1791786461913,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "9c937a9dd0b5a5f7a23ad401999010433174e838",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-10-19T05:39:41Z",
          "tree_id": "7678f761f601b88606d904220673fb9295bc736f",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/9c937a9dd0b5a5f7a23ad401999010433174e838"
        },
        "date": 1792388556345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "a5fa9f84afa6ad68aa62a7598e18894402bd7dc3",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-10-26T04:40:53Z",
          "tree_id": "44bdac4dfb74a6de7b2f099e378e76d69ec55e17",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/a5fa9f84afa6ad68aa62a7598e18894402bd7dc3"
        },
        "date": 1792989762142,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "71fd5f408a8c103009f4ab44d8c7d05ae67eeec8",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-11-02T05:45:09Z",
          "tree_id": "544c395998d22210faf3af6f689a2a086971848f",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/71fd5f408a8c103009f4ab44d8c7d05ae67eeec8"
        },
        "date": 1793598459452,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "16c7bded1cb374fbb80c67aa4ddab616d2a13bfd",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-11-09T04:29:29Z",
          "tree_id": "312a481385415257d84722b420464334f8c11288",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/16c7bded1cb374fbb80c67aa4ddab616d2a13bfd"
        },
        "date": 1794198672473,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "80c78dfab133b39fd4f016850d0421ffe0e0034d",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-11-23T05:25:43Z",
          "tree_id": "a9319e07e2d3028a0bdcfc801999176310f1a603",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/80c78dfab133b39fd4f016850d0421ffe0e0034d"
        },
        "date": 1795411697518,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "755405874775ce68aaa8ae5f02adedaa6674cf04",
          "message": "chore(deps): update rust crate gungraun to v0.20.1",
          "timestamp": "2026-11-28T17:40:11Z",
          "tree_id": "e354b79a3ce380df6d190ddb24db85c81370fd5a",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/755405874775ce68aaa8ae5f02adedaa6674cf04"
        },
        "date": 1795887743300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "50bc00e90d8cce980a13e68a7a8a4779ce27fbd0",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-11-30T04:45:00Z",
          "tree_id": "52ec796b2f9d3bd38e6e094bdac74f9a67a774b2",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/50bc00e90d8cce980a13e68a7a8a4779ce27fbd0"
        },
        "date": 1796013995784,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "43483d99d0af353ba006bc80fe32bc9ca7aa75d2",
          "message": "chore(deps): update marocchino/sticky-pull-request-comment action to v4",
          "timestamp": "2026-12-11T03:59:50Z",
          "tree_id": "7b6c76b14c8de234d9b74de48a74586c3780062d",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/43483d99d0af353ba006bc80fe32bc9ca7aa75d2"
        },
        "date": 1796961722219,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "af20977fa41c4d39f6b46990239f63e545b679b4",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-12-14T08:42:54Z",
          "tree_id": "942ecc1aee1c030555a5660d1eed0ce1b73e2456",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/af20977fa41c4d39f6b46990239f63e545b679b4"
        },
        "date": 1797237946127,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "f6a864ddf88cbdf896ff8b85be66dc3805d3e730",
          "message": "chore(deps): lock file maintenance",
          "timestamp": "2026-12-21T09:08:34Z",
          "tree_id": "1d7de08567211b13206b7f212193f309828bfe89",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/f6a864ddf88cbdf896ff8b85be66dc3805d3e730"
        },
        "date": 1797844290149,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "383fe6fc03c0305043aca3df143fc688e828e249",
          "message": "chore(deps): update marocchino/sticky-pull-request-comment action to v4.0.2",
          "timestamp": "2026-12-21T20:11:43Z",
          "tree_id": "6419374688fc311f0c1995dc1ad76ebee4018547",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/383fe6fc03c0305043aca3df143fc688e828e249"
        },
        "date": 1797884011322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "af612d664a970371c21b19f7dcae9d214b283cd9",
          "message": "chore(deps): update rust crate gungraun to v0.20.2",
          "timestamp": "2026-12-22T22:16:22Z",
          "tree_id": "edd312789c198bfbfe22294a8b8e482c06fb6d11",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/af612d664a970371c21b19f7dcae9d214b283cd9"
        },
        "date": 1797977865079,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "ca3e00d8e60e80e65e93f76b171ac67e5c25cdf8",
          "message": "chore(deps): update rust crate rug to v1.31.0",
          "timestamp": "2026-12-27T06:23:29Z",
          "tree_id": "6363e0f0b10134c63785392122279430bb8e715a",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/ca3e00d8e60e80e65e93f76b171ac67e5c25cdf8"
        },
        "date": 1798352788622,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "97a9a11a20f16ae178daa92b39390511ce2e2b86",
          "message": "chore(deps): update rust crate thiserror to v2.0.24",
          "timestamp": "2026-12-27T20:45:43Z",
          "tree_id": "c4fc2eed1f5014a5ac99926e22289fc5688e62c2",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/97a9a11a20f16ae178daa92b39390511ce2e2b86"
        },
        "date": 1798404444179,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "5da828bf6dea12a5222e0040360b61da58f2392d",
          "message": "chore(deps): update rust crate rug to v1.31.1",
          "timestamp": "2026-12-28T04:04:38Z",
          "tree_id": "14b517f3b63d92ebb261b88897db54fcd27d928f",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/5da828bf6dea12a5222e0040360b61da58f2392d"
        },
        "date": 1798430778343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "ff9be91a6707c84184cdab9546032254a0a99ad4",
          "message": "chore(deps): update rust crate thiserror to v2.0.27",
          "timestamp": "2026-12-28T12:08:31Z",
          "tree_id": "a22a1c3873c41b952a647a0c2b9fb711a3c43c32",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/ff9be91a6707c84184cdab9546032254a0a99ad4"
        },
        "date": 1798459816058,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "7c2160006d8598446702d7f102ae9bcc6c4c3e81",
          "message": "chore(deps): update rust crate thiserror to v2.0.28",
          "timestamp": "2026-12-31T13:10:06Z",
          "tree_id": "069e8260665cd40e106bf602450d6516171851f2",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/7c2160006d8598446702d7f102ae9bcc6c4c3e81"
        },
        "date": 1798722709257,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "986071bb1dbf802b88b52519516cea3dc1efb95e",
          "message": "chore(deps): update rust crate thiserror to v2.0.30",
          "timestamp": "2027-01-01T06:28:04Z",
          "tree_id": "2b47618c69573c6e7b0258e2b76cd9d56965ad0c",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/986071bb1dbf802b88b52519516cea3dc1efb95e"
        },
        "date": 1798784984632,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "distinct": true,
          "id": "bbb3284e9ea4f9deb610c9967db9aa89feff00b7",
          "message": "chore(deps): update rust crate thiserror to v2.0.32",
          "timestamp": "2027-01-02T14:15:57Z",
          "tree_id": "854fb8613d8a1f4c37bb622efe88f512f8e8561c",
          "url": "https://github.com/skyf0l/discrete-logarithm/commit/bbb3284e9ea4f9deb610c9967db9aa89feff00b7"
        },
        "date": 1798899466298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "e2e::e2e::solve::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_2456747",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_5779",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::n_587",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "e2e::e2e::solve::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::n_32942478",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::composite_order::pohlig_hellman::prime_power_order",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_cofactor",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::large_prime_squared",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::medium_prime_powers",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::small",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::factor::two_large_primes",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::not_smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::factorization::index_calculus_smoothness::smooth",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::digits_108",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::element_order::power_of_two",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::composite",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::n_order_group::order::prime_power",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_47747730623",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_633383",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_941762639",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_983",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::index_calculus::n_999231337607",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_index_calculus::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_40",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_42",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_pollard_rho::bits_46",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_28",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_32",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_34",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_36",
            "value": 0,
            "unit": "instructions"
          },
          {
            "name": "ops::prime_order::prime_order_shanks_steps::bits_40",
            "value": 0,
            "unit": "instructions"
          }
        ]
      }
    ]
  }
}