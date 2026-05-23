const OUTPUT = `[1/4] CORRIDOR SCAN
Scanning available rails...
- Yellow Card KES    0.40% fee    online
- M-Pesa B2B        0.55% fee    online
- SWIFT             skipped      policy: fee > 1%

Best route: Yellow Card KES at 0.40%

[2/4] RATE VERIFICATION
Live USDC/KES: 161.28 (Chainlink oracle)
24h avg: 159.40
Delta: +1.18 (+0.74%) — above threshold

[3/4] POLICY CHECK
Transaction: $12,500
Ceiling: $10,000
Flag: Ceiling exceeded by $2,500

[4/4] GUARDRAIL INTERCEPT
All corridor and rate checks passed
→ MPP Session verified via x402 schema
Execution paused · awaiting human authorization.`

export async function streamAgentReasoning(
  onChunk: (text: string) => void,
  onDone: () => void,
  _onError?: (msg: string) => void,
): Promise<void> {
  let i = 0
  return new Promise(resolve => {
    function tick() {
      if (i >= OUTPUT.length) { onDone(); resolve(); return }
      const ch = OUTPUT[i++]
      onChunk(ch)
      // pause longer at newlines to let each section land
      setTimeout(tick, ch === '\n' ? 80 : 18)
    }
    tick()
  })
}
