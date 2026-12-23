export const SONNET_56 = Object.freeze({
  model: "claude-sonnet-5-6",
  inputUsdPerM: 2.0,
  outputUsdPerM: 10.0,
  maxContext: 1_000_000,
});

export function computeBudget({ inK = 200, outK = 20, thinking = "adaptive" }) {
  const inputTokens = Math.max(0, Number(inK) || 0) * 1000;
  const outputTokens = Math.max(0, Number(outK) || 0) * 1000;
  const totalUsd = (inputTokens * SONNET_56.inputUsdPerM + outputTokens * SONNET_56.outputUsdPerM) / 1_000_000;
  return {
    model: SONNET_56.model,
    thinkingMode: thinking,
    inputTokens,
    outputTokens,
    estimatedUsd: Number(totalUsd.toFixed(4)),
    withinContextLimit: inputTokens + outputTokens <= SONNET_56.maxContext,
  };
}
