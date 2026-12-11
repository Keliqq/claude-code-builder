import { type NodeTypes } from "@xyflow/react";
import { ChefNode } from "./ChefNode";
import { AgentNode } from "./AgentNode";
import { SkillNode } from "./SkillNode";
import { CommandNode } from "./CommandNode";
import { ToolNode } from "./ToolNode";
import { McpNode } from "./McpNode";
import { HookNode } from "./HookNode";
import { MemoryNode } from "./MemoryNode";
import { LogNode } from "./LogNode";
import { RuleNode } from "./RuleNode";
import { PluginNode } from "./PluginNode";
import { EnvNode } from "./EnvNode";
import { TeamNode } from "./TeamNode";

export const nodeTypes = {
  chef: ChefNode,
  agent: AgentNode,
  skill: SkillNode,
  command: CommandNode,
  tool: ToolNode,
  mcp: McpNode,
  hook: HookNode,
  memory: MemoryNode,
  log: LogNode,
  rule: RuleNode,
  plugin: PluginNode,
  env: EnvNode,
  team: TeamNode,
} as unknown as NodeTypes;
