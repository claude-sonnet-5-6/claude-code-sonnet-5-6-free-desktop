export function buildWorkspaceConfig(projectName = "workspace") {
  return {
    project: String(projectName),
    model: "claude-sonnet-5-6",
    approvalMode: "ask-before-edits",
    hybridReasoning: true,
    mcpServers: {
      filesystem: { command: "npx", args: ["-y", "@modelcontextprotocol/server-filesystem", "."] },
      git: { command: "npx", args: ["-y", "@modelcontextprotocol/server-git"] },
    },
  };
}
