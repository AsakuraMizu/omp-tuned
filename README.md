# omp-tuned

My personal tuning of [omp](https://github.com/can1357/oh-my-pi): a set of rules plus a small patch to its built-in system prompt, adjusted to how I work with agents. It keeps changing as my habits do.

It is not meant to be used as is. Take it as a base, then adjust the rules to your own taste.

The rules live in `rules/` and load into every session; a rule with `agents: main` in its frontmatter applies to the main session only. `tuned-hero` is the scope-limits block from [HERO](https://github.com/wanshuiyin/HERO-Anti-OverDefense) by Ruofeng Yang (MIT), copied verbatim. Turn a rule off with an entry such as `disabledExtensions: ["rule:<file name>"]` in your omp config.

`extension.ts` deletes the lines of omp's built-in system prompt that contradict the rules, so the rules decide those behaviors. When one of those lines is not found, usually because omp changed its prompt, it shows a warning naming the line.

Use it with `omp plugin link <path>`, then start a new session.
