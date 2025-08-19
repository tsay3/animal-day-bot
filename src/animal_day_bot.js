"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// import * as process from 'process';
var yaml = require('js-yaml');
var fs = require('fs');
var holidays = [];
try {
    var animals = yaml.load(fs.readFileSync('src/animals.yaml', 'utf8'));
    holidays = animals["holidays"];
}
catch (e) {
    console.log(e);
}
// dotenv.config();
// const agent = new AtpAgent({
//     service: 'https://bsky.social',
// })
// async function announce_holiday(id: number) {
//     let message: string = holidays[id]["message"];
//     await agent.login({ identifier: process.env.BLUESKY_USERNAME!, password: process.env.BLUESKY_PASSWORD!})
//     await agent.post({text: message});
//     console.log(holidays[id]["name"]);
// }
// console.log(animals.length);
// console.log("Hello world")
holidays.forEach(function (day, index) {
    console.log(index, day.name);
    // let job = new CronJob(day.schedule, () => {announce_holiday(id)});
    // job.start();
});
// for (const day of holidays) {
// let job = new CronJob(day.schedule, () => {announce_holiday(id)});
// job.start();
// }
// const gorilla_job = new CronJob(world_gorilla_day, gorilla_day_announcement);
// const whooping_crane_job = new CronJob(whooping_crane_festival, whooping_crane_day_announcement);
// gorilla_job.start();
// whooping_crane_job.start();
// async function zebra_day() {}
// async function western_monarch_day() {}
// async function world_bonobo_day() {}
// async function world_hippo_day() {}
// async function world_pangolin_day() {}
// async function world_whale_day() {
//     await agent.login({ identifier: process.env.BLUESKY_USERNAME!, password: process.env.BLUESKY_PASSWORD!})
//     await agent.post({
//         text: "Celebrate the giants of the sea today, World Whale Day! 🐳🐳 \
// \
// The blue whale is the largest known animal to exist, but whales come in all sizes, down to the 8 foot long dwarf sperm whale. \
// \
// Learn more about World Whale Day here! https://nationaltoday.com/world-whale-day/"
//     });
//     console.log("World Whale Day Day")
// }
// async function whooping_crane_festival() {
//     await agent.login({ identifier: process.env.BLUESKY_USERNAME!, password: process.env.BLUESKY_PASSWORD!})
//     await agent.post({
//         text: "Today is the first day of the Whooping Crane Festival! 🪽🪽 \
// \
// This four-day festival is celebrated in the Coastal Bend area of Texas, their only natural habitat in the USA. But these endangered birds are appreciated across the world! \
// \
// Learn more about the Whooping Crane Festival here! https://nationaltoday.com/whooping-crane-festival/"
//     });
//     console.log("Whooping Crane Festival.")
// }
// async function international_polar_bear_day() {}
// async function buzzards_day() {}
// async function national_panda_day() {}
// async function frog_sparrow_day() {}
// async function international_seal_day() {}
// async function world_bear_day() {}
// async function manatee_appreciation_day() {}
// async function world_aquatic_animal_day() {}
// async function world_stray_animals_day() {}
// async function international_beaver_day() {}
// async function bat_appreciation_day() {}
// async function international_pallas_cat_day() {}
// async function world_tapir_day() {}
// async function international_hyena_day() {}
// async function world_tuna_day() {}
// async function international_leopard_day() {}
// async function wild_koala_day() {}
// async function world_donkey_day() {}
// async function world_bee_day() {}
// async function world_fish_migration_day_spring() {}
// async function world_turtle_day() {}
// async function world_otter_day() {}
// async function world_parrot_day() {}
// async function international_lynx_day() {}
// async function national_cougar_day() {}
// async function world_sea_turtle_day() {}
// async function world_croc_day() {}
// async function world_giraffe_day() {}
// async function world_camel_day() {}
// async function shark_awareness_day() {}
// async function world_chimpanzee_day() {}
// async function world_orca_day() {}
// async function world_snake_day() {}
// async function international_tiger_day() {}
// async function international_clouded_leopard_day() {}
// async function international_moon_bear_day() {}
// async function world_lion_day() {}
// async function world_elephant_day() {}
// async function world_hirola_day() {}
// async function international_wolf_day() {}
// async function national_honey_bee_day() {}
// async function world_orangutan_day() {}
// async function world_african_wild_dog_day() {}
// async function international_whale_shark_day() {}
// async function international_vulture_awareness_day() {}
// async function international_primate_day() {}
// async function japan_dolphin_day() {}
// async function world_manta_day() {}
// async function international_red_panda_day() {}
// async function world_rhino_day() {}
// async function world_gorilla_day() {
//     await agent.login({ identifier: process.env.BLUESKY_USERNAME!, password: process.env.BLUESKY_PASSWORD!})
//     await agent.post({
//         text: "It's World Gorilla Day! 🦍🦍🦍\
//         \
//         These gentle simians are the largest primates on earth. All five subspecies are endangered, threatened by poaching and habitat loss.\
//         \
//         Learn more about gorillas from the WWF here! https://www.wwf.org.uk/learn/world-days/world-gorilla-day"
//     });
//     console.log("World Gorilla Day.")
// }
// async function world_cassowary_day() {}
// async function world_farmed_animals_day() {}
// async function world_animal_day() {}
// async function world_okapi_day() {}
// async function international_sloth_day() {}
// async function national_reptile_awareness_day() {}
// async function international_wombat_day() {}
// async function international_snow_leopard_day() {}
// async function freshwater_dolphin_day() {}
// async function international_gibbon_day() {}
// async function world_fish_migration_day_fall() {}
// async function world_lemur_day() {}
// async function national_bison_day() {}
// async function world_anteater_day() {}
// async function international_jaguar_day() {}
// async function international_cheetah_day() {}
// async function wildlife_conservation_day() {}
// async function international_animal_rights_day() {}
// async function monkey_day() {
//     await agent.login({ identifier: process.env.BLUESKY_USERNAME!, password: process.env.BLUESKY_PASSWORD!})
//     await agent.post({
//         text: "Time to go bananas 🍌🍌, it's Monkey Day today!! 🐒🐒 \
// \
// There are over 300 species of monkeys, and they don't just eat bananas - they are omnivores, able to enjoy nuts, leaves, bark, insects, even eggs! \
// \
// Learn more about Monkey Day here! https://nationaltoday.com/monkey-day/"
//     });
//     console.log("Monkey Day")
// }
// async function national_serpent_day() {}
// async function national_marmot_day() {}
// async function hedgehog_day() {}
// async function national_golden_retriever_day() {}
// async function national_bird_day() {}
// async function national_penguin_day() {}
// async function squirrel_appreciation_day() {}
// async function key_deer_awareness_day() {}
// async function save_the_florida_panther_day() {}
// async function cuddly_kitten_day() {}
// async function national_puppy_day() {}
// async function national_ferret_day() {}
// async function world_rat_day() {}
// async function national_siamese_cat_day() {}
// async function pygmy_hippo_day() {}
// async function hamster_day() {}
// async function world_penguin_day() {}
// async function national_tabby_day() {}
// async function international_chihuahua_day() {}
// async function national_alligator_day() {}
// async function national_snail_day() {}
// async function international_corgi_day() {}
// async function national_black_bear_day() {}
// async function national_catfish_day() {}
// async function national_kitten_day() {}
// async function national_sea_serpent_day() {}
// async function national_sled_dog_day() {}
// async function scottish_wildcat_day() {}
// async function world_lizard_day() {}
// async function black_cat_appreciation_day() {}
// async function national_dog_day() {}
// async function national_hummingbird_day() {}
// async function national_iguana_awareness_day() {}
// async function international_rabbit_day() {}
// async function national_raccoon_day() {}
// async function national_black_dog_day() {}
// async function national_badger_day() {}
// async function world_octopus_day() {}
// async function global_cat_day() {}
// async function national_mule_day() {}
// async function jellyfish_day() {}
// async function alascattalo_day() {}
