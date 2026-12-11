import { world, system, ItemStack } from "@minecraft/server";

const NORMAL_CHANCE = 0.2;
const BOSS_CHANCE = 0.1;
const BOSSES = new Set(["minecraft:ender_dragon", "minecraft:wither"]);

const TROPHIES = {
  "minecraft:allay": "utilitycraft:allay_trophy",
  "minecraft:armadillo": "utilitycraft:armadillo_trophy",
  "minecraft:axolotl": "utilitycraft:axolotl_trophy",
  "minecraft:bat": "utilitycraft:bat_trophy",
  "minecraft:bee": "utilitycraft:bee_trophy",
  "minecraft:blaze": "utilitycraft:blaze_trophy",
  "minecraft:bogged": "utilitycraft:bogged_trophy",
  "minecraft:breeze": "utilitycraft:breeze_trophy",
  "minecraft:camel": "utilitycraft:camel_trophy",
  "minecraft:camel_husk": "utilitycraft:camel_husk_trophy",
  "minecraft:cat": "utilitycraft:cat_trophy",
  "minecraft:cave_spider": "utilitycraft:cave_spider_trophy",
  "minecraft:chicken": "utilitycraft:chicken_trophy",
  "minecraft:cod": "utilitycraft:cod_trophy",
  "minecraft:copper_golem": "utilitycraft:copper_golem_trophy",
  "minecraft:cow": "utilitycraft:cow_trophy",
  "minecraft:creaking": "utilitycraft:creaking_trophy",
  "minecraft:creeper": "utilitycraft:creeper_trophy",
  "minecraft:dolphin": "utilitycraft:dolphin_trophy",
  "minecraft:donkey": "utilitycraft:donkey_trophy",
  "minecraft:drowned": "utilitycraft:drowned_trophy",
  "minecraft:elder_guardian": "utilitycraft:elder_guardian_trophy",
  "minecraft:ender_dragon": "utilitycraft:ender_dragon_trophy",
  "minecraft:enderman": "utilitycraft:enderman_trophy",
  "minecraft:endermite": "utilitycraft:endermite_trophy",
  "minecraft:evocation_illager": "utilitycraft:evoker_trophy",
  "minecraft:fox": "utilitycraft:fox_trophy",
  "minecraft:frog": "utilitycraft:frog_trophy",
  "minecraft:ghast": "utilitycraft:ghast_trophy",
  "minecraft:glow_squid": "utilitycraft:glow_squid_trophy",
  "minecraft:goat": "utilitycraft:goat_trophy",
  "minecraft:guardian": "utilitycraft:guardian_trophy",
  "minecraft:happy_ghast": "utilitycraft:happy_ghast_trophy",
  "minecraft:hoglin": "utilitycraft:hoglin_trophy",
  "minecraft:horse": "utilitycraft:horse_trophy",
  "minecraft:husk": "utilitycraft:husk_trophy",
  "minecraft:iron_golem": "utilitycraft:iron_golem_trophy",
  "minecraft:llama": "utilitycraft:llama_trophy",
  "minecraft:magma_cube": "utilitycraft:magma_cube_trophy",
  "minecraft:mooshroom": "utilitycraft:mooshroom_trophy",
  "minecraft:mule": "utilitycraft:mule_trophy",
  "minecraft:nautilus": "utilitycraft:nautilus_trophy",
  "minecraft:ocelot": "utilitycraft:ocelot_trophy",
  "minecraft:panda": "utilitycraft:panda_trophy",
  "minecraft:parched": "utilitycraft:parched_trophy",
  "minecraft:parrot": "utilitycraft:parrot_trophy",
  "minecraft:phantom": "utilitycraft:phantom_trophy",
  "minecraft:pig": "utilitycraft:pig_trophy",
  "minecraft:piglin": "utilitycraft:piglin_trophy",
  "minecraft:piglin_brute": "utilitycraft:piglin_brute_trophy",
  "minecraft:zombie_pigman": "utilitycraft:piglinzombie_trophy",
  "minecraft:pillager": "utilitycraft:pillager_trophy",
  "minecraft:polar_bear": "utilitycraft:polar_bear_trophy",
  "minecraft:pufferfish": "utilitycraft:pufferfish_trophy",
  "minecraft:rabbit": "utilitycraft:rabbit_trophy",
  "minecraft:ravager": "utilitycraft:ravager_trophy",
  "minecraft:salmon": "utilitycraft:salmon_trophy",
  "minecraft:sheep": "utilitycraft:sheep_trophy",
  "minecraft:shulker": "utilitycraft:shulker_trophy",
  "minecraft:silverfish": "utilitycraft:silverfish_trophy",
  "minecraft:skeleton": "utilitycraft:skeleton_trophy",
  "minecraft:skeleton_horse": "utilitycraft:skeleton_horse_trophy",
  "minecraft:slime": "utilitycraft:slime_trophy",
  "minecraft:sniffer": "utilitycraft:sniffer_trophy",
  "minecraft:snow_golem": "utilitycraft:snow_golem_trophy",
  "minecraft:spider": "utilitycraft:spider_trophy",
  "minecraft:squid": "utilitycraft:squid_trophy",
  "minecraft:stray": "utilitycraft:stray_trophy",
  "minecraft:strider": "utilitycraft:strider_trophy",
  "minecraft:sulfur_cube": "utilitycraft:sulfur_cube_trophy",
  "minecraft:tadpole": "utilitycraft:tadpole_trophy",
  "minecraft:trader_llama": "utilitycraft:trader_llama_trophy",
  "minecraft:tropicalfish": "utilitycraft:tropical_fish_trophy",
  "minecraft:turtle": "utilitycraft:turtle_trophy",
  "minecraft:vex": "utilitycraft:vex_trophy",
  "minecraft:villager_v2": "utilitycraft:villager_trophy",
  "minecraft:vindicator": "utilitycraft:vindicator_trophy",
  "minecraft:wandering_trader": "utilitycraft:wandering_trader_trophy",
  "minecraft:warden": "utilitycraft:warden_trophy",
  "minecraft:witch": "utilitycraft:witch_trophy",
  "minecraft:wither": "utilitycraft:wither_trophy",
  "minecraft:wither_skeleton": "utilitycraft:wither_skeleton_trophy",
  "minecraft:wolf": "utilitycraft:wolf_trophy",
  "minecraft:zoglin": "utilitycraft:zoglin_trophy",
  "minecraft:zombie": "utilitycraft:zombie_trophy",
  "minecraft:zombie_horse": "utilitycraft:zombie_horse_trophy",
  "minecraft:zombie_nautilus": "utilitycraft:zombie_nautilus_trophy",
  "minecraft:zombie_villager_v2": "utilitycraft:zombie_villager_trophy",
};

world.afterEvents.entityDie.subscribe(({ deadEntity, damageSource }) => {
  const killer = damageSource.damagingEntity;
  if (killer?.typeId !== "minecraft:player" || !world.gameRules.doMobLoot) return;

  const type = deadEntity.typeId;
  const trophy = TROPHIES[type];
  if (!trophy || Math.random() >= (BOSSES.has(type) ? BOSS_CHANCE : NORMAL_CHANCE)) return;

  // The dragon dies in mid-air, often over the void, so drop its trophy at the player.
  const source = type === "minecraft:ender_dragon" ? killer : deadEntity;
  const { dimension, location } = source;
  system.run(() => dimension.spawnItem(new ItemStack(trophy), location));
});
