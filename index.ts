import { ChainConfigService, IntentGateway } from "@hyperbridge/sdk";

function main() {
  const chainConfig = new ChainConfigService();

  const address = chainConfig.getDaiAsset("EVM-97");

  console.log(address);
}

main();

// npx tsx index.ts
