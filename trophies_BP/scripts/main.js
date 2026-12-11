import { system } from "@minecraft/server";
import "./drops.js";

system.beforeEvents.startup.subscribe(({ blockComponentRegistry }) => {
  blockComponentRegistry.registerCustomComponent("utilitycraft:trophy", {
    onRedstoneUpdate({ block, powerLevel }, { params }) {
      const powered = powerLevel > 0;
      if (block.permutation.getState("utilitycraft:powered") === powered) return;
      block.setPermutation(block.permutation.withState("utilitycraft:powered", powered));
      if (powered) block.dimension.playSound(params.sound, block.center());
    },
  });
});
