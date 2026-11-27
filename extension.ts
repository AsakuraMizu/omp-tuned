import type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent";

type Agent = "main" | "sub";

interface Patch {
  id: string;
  agents: Agent[];
  find: string;
  replace?: string;
  optional?: boolean;
}

const OMP_VERSION = "19.2.1";

const patches: Patch[] = [
  {
    id: "advance-the-task",
    agents: ["main", "sub"],
    find: "- Each response MUST advance the task; completion only stopping condition.",
  },
  {
    id: "informed-action",
    agents: ["main", "sub"],
    find: "- MUST default to informed action; do not ask for confirmation when tools or repo context can answer.",
  },
  {
    id: "verify-before-yield",
    agents: ["main"],
    find: "- Before yielding, MUST verify every code change once, after your last edit: the cheapest check that covers it. NEVER run checks while edits are still coming.",
  },
  {
    id: "name-the-check",
    agents: ["main"],
    find: "- A reply to a code change MUST name the check you ran after your last edit, and its result. No such check? You are not done: run it, then reply.",
  },
  {
    id: "empty-critical",
    agents: ["main"],
    find: "<critical>\n</critical>",
    optional: true,
  },
  {
    id: "never-yield",
    agents: ["main", "sub"],
    find: "- NEVER yield while actionable work remains; a finished phase or todo is not a stop.",
  },
  {
    id: "checks-critical",
    agents: ["main"],
    find: ", and NEVER yield a code change unverified: one check after the last edit, the cheapest that covers it.",
    replace: ".",
  },
  {
    id: "recheck-before-yield",
    agents: ["main"],
    find: " NEVER yield code you have not checked since its last edit.",
  },
  {
    id: "docs-changelog",
    agents: ["main"],
    find: "# 3. Cleanup\nAfter smoke proof: permanent fix/feature: update docs/changelog; delete throwaway scripts.",
  },
  {
    id: "docs-changelog",
    agents: ["sub"],
    find: "# 3. Cleanup\nPermanent fix/feature: update docs/changelog; delete throwaway scripts.",
  },
  {
    id: "cutover-comments",
    agents: ["main", "sub"],
    find: "obsolete code, comments, ",
    replace: "obsolete code, ",
  },
  {
    id: "comment-trims",
    agents: ["main", "sub"],
    find: "comment trims, changelog lines, ",
    optional: true,
  },
];

function apply(blocks: string[], patch: Patch): string[] | undefined {
  for (const [index, block] of blocks.entries()) {
    const start = block.indexOf(patch.find);
    if (start === -1) continue;
    let end = start + patch.find.length;
    const wholeLine = (start === 0 || block[start - 1] === "\n") && block[end] === "\n";
    if (patch.replace === undefined && wholeLine) end += 1;
    const patched = block.slice(0, start) + (patch.replace ?? "") + block.slice(end);
    return blocks.with(index, patched);
  }
  return undefined;
}

export default function ompTuned(pi: ExtensionAPI) {
  pi.setLabel("omp-tuned");
  const reported = new Set<string>();

  pi.on("before_agent_start", (event, ctx) => {
    const agent: Agent = ctx.agent.kind;
    let blocks = event.systemPrompt;
    const missed: string[] = [];
    for (const patch of patches) {
      if (!patch.agents.includes(agent)) continue;
      const next = apply(blocks, patch);
      if (next) blocks = next;
      else if (!patch.optional) missed.push(patch.id);
    }

    const fresh = missed.filter(id => !reported.has(id));
    if (fresh.length > 0) {
      for (const id of fresh) reported.add(id);
      const message = `omp-tuned: built-in prompt text not found for ${fresh.join(", ")}; written against omp ${OMP_VERSION}, check the patch list`;
      pi.logger.warn(message);
      ctx.ui.notify(message, "warning");
    }

    return { systemPrompt: blocks };
  });
}
