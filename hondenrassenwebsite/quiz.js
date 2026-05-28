// ── Hondenquiz — decision tree met 4 vragen en 72 uitkomsten ──

// ── Rassen database ──
// Sleutelformaat: grootte_wandeling_woning_bezig
// dogSlug = de slug voor de Dog CEO API (https://dog.ceo/api/breed/{slug}/images/random)
const uitkomsten = {
  // ── Groot + 1 lange wandeling ──
  groot_lang_huisZonder_minimaal:   { naam: "Greyhound",                    dogSlug: "greyhound",               beschrijving: "De greyhound is een rustige, elegante hond die ondanks zijn formaat weinig ruimte nodig heeft. Hij is zacht, lief en heerlijk lui binnenshuis.",                                     eigenschappen: ["Rustig", "Elegant", "Weinig blaffen", "Zacht"] },
  groot_lang_huisZonder_veel:       { naam: "Duitse Herder",                dogSlug: "germanshepherd",           beschrijving: "De duitse herder is intelligent, loyaal en veelzijdig. Hij houdt van trainen en is een uitstekende werkhond en gezinsbeschermer.",                                               eigenschappen: ["Intelligent", "Loyaal", "Trainbaar", "Beschermend"] },
  groot_lang_huisMet_minimaal:      { naam: "Berner Sennenhond",            dogSlug: "mountain/bernese",         beschrijving: "De berner sennenhond is een grote, vriendelijke en rustige hond. Hij is dol op kinderen en houdt van een lange wandeling door de natuur.",                                     eigenschappen: ["Vriendelijk", "Rustig", "Gezinshond", "Trouw"] },
  groot_lang_huisMet_veel:          { naam: "Border Collie",                dogSlug: "collie/border",            beschrijving: "De border collie is de slimste hond ter wereld. Hij heeft veel mentale uitdaging nodig en leert razendsnel nieuwe trucs.",                                                      eigenschappen: ["Zeer intelligent", "Actief", "Trainbaar", "Energiek"] },
  groot_lang_appMet_minimaal:       { naam: "Deense Dog",                   dogSlug: "dane/great",               beschrijving: "De deense dog is een zachte reus. Ondanks zijn enorme formaat is hij kalm, vriendelijk en houdt hij van knuffelen op de bank.",                                                eigenschappen: ["Kalm", "Vriendelijk", "Groot", "Zacht"] },
  groot_lang_appMet_veel:           { naam: "Weimaraner",                   dogSlug: "weimaraner",               beschrijving: "De weimaraner is energiek, atletisch en intelligent. Hij houdt van actieve baasjes die hem mentaal en fysiek uitdagen.",                                                        eigenschappen: ["Energiek", "Atletisch", "Intelligent", "Actief"] },
  groot_lang_appZonder_minimaal:    { naam: "Windhond",                     dogSlug: "whippet",                  beschrijving: "De windhond is snel maar rustig van aard. Hij past verrassend goed in een appartement en houdt van korte sprintjes en lange rustmomenten.",                                   eigenschappen: ["Rustig", "Snel", "Zelfstandig", "Elegant"] },
  groot_lang_appZonder_veel:        { naam: "Dobermann",                    dogSlug: "dobermann",                beschrijving: "De dobermann is alert, intelligent en loyaal. Met de juiste training is hij een fantastische metgezel voor actieve baasjes.",                                                    eigenschappen: ["Alert", "Loyaal", "Intelligent", "Beschermend"] },

  // ── Groot + 2/3 medium wandelingen ──
  groot_medium_huisZonder_minimaal: { naam: "Labrador Retriever",           dogSlug: "labrador",                 beschrijving: "De labrador is de populairste hond ter wereld. Vriendelijk, geduldig en dol op iedereen — ideaal voor rustige gezinnen.",                                                      eigenschappen: ["Vriendelijk", "Geduldig", "Gezinshond", "Vrolijk"] },
  groot_medium_huisZonder_veel:     { naam: "Belgische Mechelaar",          dogSlug: "malinois",                 beschrijving: "De belgische mechelaar is een werkhond door en door. Hij is intelligent, energiek en houdt van uitdagende trainingssessies.",                                                  eigenschappen: ["Intelligent", "Energiek", "Werkhond", "Alert"] },
  groot_medium_huisMet_minimaal:    { naam: "Golden Retriever",             dogSlug: "retriever/golden",         beschrijving: "De golden retriever is lief, geduldig en perfect voor gezinnen. Hij houdt van water, spelen en is geweldig met kinderen.",                                                    eigenschappen: ["Lief", "Geduldig", "Gezinshond", "Speels"] },
  groot_medium_huisMet_veel:        { naam: "Australian Shepherd",          dogSlug: "australian/shepherd",      beschrijving: "De australian shepherd is slim, actief en houdt van werken. Hij leert snel en heeft dagelijkse mentale uitdaging nodig.",                                                     eigenschappen: ["Slim", "Actief", "Trainbaar", "Loyaal"] },
  groot_medium_appMet_minimaal:     { naam: "Bullmastiff",                  dogSlug: "mastiff/bull",             beschrijving: "De bullmastiff is groot, rustig en beschermend. Hij is loyaal aan zijn gezin en hoeft niet per se een tuin te hebben.",                                                      eigenschappen: ["Rustig", "Beschermend", "Loyaal", "Zelfverzekerd"] },
  groot_medium_appMet_veel:         { naam: "Duitse Staande Hond",          dogSlug: "pointer/german",           beschrijving: "De duitse staande hond is een veelzijdige jachthond die ook graag traint. Energiek, vriendelijk en intelligent.",                                                             eigenschappen: ["Energiek", "Vriendelijk", "Veelzijdig", "Intelligent"] },
  groot_medium_appZonder_minimaal:  { naam: "Rottweiler",                   dogSlug: "rottweiler",               beschrijving: "De rottweiler is sterk en zelfverzekerd. Met goede socialisatie is hij een trouwe, kalme metgezel.",                                                                          eigenschappen: ["Sterk", "Zelfverzekerd", "Loyaal", "Beschermend"] },
  groot_medium_appZonder_veel:      { naam: "Boxer",                        dogSlug: "boxer",                    beschrijving: "De boxer is eeuwig jong van geest. Hij is speels, energiek en dol op actieve baasjes die van bewegen houden.",                                                               eigenschappen: ["Speels", "Energiek", "Vrolijk", "Loyaal"] },

  // ── Groot + 2 medium + 1 hele lange wandeling ──
  groot_extra_huisZonder_minimaal:  { naam: "Sint-Bernard",                 dogSlug: "stbernard",                beschrijving: "De sint-bernard is een zachte reus die van rustige wandelingen geniet. Geduldig, vriendelijk en dol op kinderen.",                                                           eigenschappen: ["Vriendelijk", "Geduldig", "Zacht", "Groot"] },
  groot_extra_huisZonder_veel:      { naam: "Husky",                        dogSlug: "husky",                    beschrijving: "De siberische husky houdt van avontuur en heeft een sterke wil. Perfect voor actieve baasjes die van lange tochten houden.",                                                eigenschappen: ["Energiek", "Avontuurlijk", "Onafhankelijk", "Roepend"] },
  groot_extra_huisMet_minimaal:     { naam: "Newfoundlander",               dogSlug: "newfoundland",             beschrijving: "De newfoundlander is een lieve, rustige reus die dol is op water. Hij is geduldig en geweldig met kinderen.",                                                                eigenschappen: ["Rustig", "Lief", "Waterhond", "Geduldig"] },
  groot_extra_huisMet_veel:         { naam: "Vizsla",                       dogSlug: "vizsla",                   beschrijving: "De vizsla is een energieke, affectieve jachthond. Hij houdt van lange tochten en intensieve trainingssessies.",                                                              eigenschappen: ["Energiek", "Affectief", "Atletisch", "Trainbaar"] },
  groot_extra_appMet_minimaal:      { naam: "Mastiff",                      dogSlug: "mastiff/english",          beschrijving: "De mastiff is een van de grootste honden ter wereld, maar ook een van de rustigste. Loyaal en beschermend van aard.",                                                       eigenschappen: ["Rustig", "Loyaal", "Groot", "Beschermend"] },
  groot_extra_appMet_veel:          { naam: "Rhodesian Ridgeback",          dogSlug: "ridgeback/rhodesian",      beschrijving: "De rhodesian ridgeback is sterk, zelfstandig en vol energie. Hij houdt van lange, intensieve bewegingssessies.",                                                             eigenschappen: ["Sterk", "Zelfstandig", "Energiek", "Atletisch"] },
  groot_extra_appZonder_minimaal:   { naam: "Akita Inu",                    dogSlug: "akita",                    beschrijving: "De akita is een trotse, waardige Japanse hond. Hij is loyaal aan zijn baasje en rustig van karakter.",                                                                      eigenschappen: ["Trots", "Loyaal", "Rustig", "Zelfstandig"] },
  groot_extra_appZonder_veel:       { naam: "Duitse Dog",                   dogSlug: "dane/great",               beschrijving: "De duitse dog combineert een imposant formaat met een zacht karakter. Actief maar ook goed te trainen.",                                                                     eigenschappen: ["Groot", "Actief", "Trainbaar", "Zacht"] },

  // ── Medium + 1 lange wandeling ──
  medium_lang_huisZonder_minimaal:  { naam: "Whippet",                      dogSlug: "whippet",                  beschrijving: "De whippet is een elegante, rustige hond die weinig verzorging nodig heeft. Binnenshuis is hij heel kalm.",                                                                   eigenschappen: ["Rustig", "Elegant", "Zacht", "Snel"] },
  medium_lang_huisZonder_veel:      { naam: "Engelse Springer Spaniël",     dogSlug: "springer/english",         beschrijving: "De engelse springer spaniël is vrolijk, energiek en dol op trainen. Een geweldige metgezel voor actieve baasjes.",                                                          eigenschappen: ["Vrolijk", "Energiek", "Trainbaar", "Sociaal"] },
  medium_lang_huisMet_minimaal:     { naam: "Chow Chow",                    dogSlug: "chow",                     beschrijving: "De chow chow is onafhankelijk en waardig. Hij is niet overdreven actief en houdt van een rustig leven.",                                                                     eigenschappen: ["Onafhankelijk", "Rustig", "Waardig", "Trouw"] },
  medium_lang_huisMet_veel:         { naam: "Australian Cattle Dog",        dogSlug: "cattledog/australian",     beschrijving: "De australian cattle dog is een slimme, hardwerkende hond. Hij houdt van uitdagende taken en veel beweging.",                                                               eigenschappen: ["Slim", "Energiek", "Trainbaar", "Alert"] },
  medium_lang_appMet_minimaal:      { naam: "Franse Bulldog",               dogSlug: "bulldog/french",           beschrijving: "De franse bulldog is rustig, gezellig en perfect voor een appartement. Hij houdt van knuffelen en is makkelijk te verzorgen.",                                              eigenschappen: ["Rustig", "Gezellig", "Makkelijk", "Grappig"] },
  medium_lang_appMet_veel:          { naam: "Portugese Waterhond",          dogSlug: "spaniel/irish",            beschrijving: "De portugese waterhond is slim, energiek en dol op water. Hij houdt van trainen en leren.",                                                                                  eigenschappen: ["Slim", "Energiek", "Waterhond", "Trainbaar"] },
  medium_lang_appZonder_minimaal:   { naam: "Basenji",                      dogSlug: "basenji",                  beschrijving: "De basenji blaft niet en is zeer zelfstandig. Een unieke, rustige hond die weinig onderhoud vraagt.",                                                                       eigenschappen: ["Rustig", "Zelfstandig", "Geen blaf", "Slim"] },
  medium_lang_appZonder_veel:       { naam: "Siberische Husky",             dogSlug: "husky",                    beschrijving: "De siberische husky is avontuurlijk en vol energie. Hij houdt van actieve baasjes en lange tochten.",                                                                       eigenschappen: ["Energiek", "Avontuurlijk", "Speels", "Zelfstandig"] },

  // ── Medium + 2/3 medium wandelingen ──
  medium_medium_huisZonder_minimaal:{ naam: "Engelse Bulldog",              dogSlug: "bulldog/english",          beschrijving: "De engelse bulldog is relaxed, vriendelijk en houdt van lui zijn. Weinig beweging en veel aandacht — dat is zijn ideale dag.",                                              eigenschappen: ["Relaxed", "Vriendelijk", "Rustig", "Gezellig"] },
  medium_medium_huisZonder_veel:    { naam: "Border Terriër",               dogSlug: "terrier/border",           beschrijving: "De border terriër is robuust, leergierig en altijd in voor een spelletje. Hij houdt van trainen en actief bezig zijn.",                                                    eigenschappen: ["Robuust", "Leergierig", "Energiek", "Speels"] },
  medium_medium_huisMet_minimaal:   { naam: "Keeshond",                     dogSlug: "keeshond",                 beschrijving: "De keeshond is vrolijk, lief en houdt van zijn gezin. Hij is niet overdreven actief en is geweldig als huishond.",                                                          eigenschappen: ["Vrolijk", "Lief", "Gezinshond", "Aanpasbaar"] },
  medium_medium_huisMet_veel:       { naam: "Samojeed",                     dogSlug: "samoyed",                  beschrijving: "De samojeed is een prachtige witte hond vol energie. Hij houdt van trainen, bewegen en is heel sociaal.",                                                                   eigenschappen: ["Energiek", "Sociaal", "Vriendelijk", "Speels"] },
  medium_medium_appMet_minimaal:    { naam: "Mopshond",                     dogSlug: "pug",                      beschrijving: "De mopshond is gezellig, grappig en houdt van zijn baasje. Hij is perfect voor een appartement en heeft weinig beweging nodig.",                                            eigenschappen: ["Gezellig", "Grappig", "Rustig", "Liefdevol"] },
  medium_medium_appMet_veel:        { naam: "Cocker Spaniël",               dogSlug: "spaniel/cocker",           beschrijving: "De cocker spaniël is vrolijk, affectief en leert graag. Hij houdt van actieve spelletjes en trainingssessies.",                                                             eigenschappen: ["Vrolijk", "Affectief", "Trainbaar", "Speels"] },
  medium_medium_appZonder_minimaal: { naam: "Shiba Inu",                    dogSlug: "shiba",                    beschrijving: "De shiba inu is zelfstandig, alert en heeft een uniek karakter. Hij is schoon, rustig en niet overdreven aanhalig.",                                                       eigenschappen: ["Zelfstandig", "Alert", "Schoon", "Trots"] },
  medium_medium_appZonder_veel:     { naam: "Beagle",                       dogSlug: "beagle",                   beschrijving: "De beagle is nieuwsgierig, vriendelijk en dol op snuffelen. Hij houdt van spelletjes en is geweldig met kinderen.",                                                         eigenschappen: ["Nieuwsgierig", "Vriendelijk", "Speels", "Sociaal"] },

  // ── Medium + 2 medium + 1 hele lange ──
  medium_extra_huisZonder_minimaal: { naam: "Basset Hound",                 dogSlug: "hound/basset",             beschrijving: "De basset hound is traag, ontspannen en houdt van snuffelen. Hij is tevreden met een rustig leven en veel liefde.",                                                         eigenschappen: ["Rustig", "Lief", "Snuffelaar", "Ontspannen"] },
  medium_extra_huisZonder_veel:     { naam: "Dalmatiër",                    dogSlug: "dalmatian",                beschrijving: "De dalmatiër is energiek, vrolijk en houdt van lange tochten. Perfect voor sportieve baasjes.",                                                                              eigenschappen: ["Energiek", "Vrolijk", "Actief", "Sociaal"] },
  medium_extra_huisMet_minimaal:    { naam: "Shar Pei",                     dogSlug: "sharpei",                  beschrijving: "De shar pei is onafhankelijk en waardig. Hij is niet overdreven actief maar houdt wel van een goede wandeling.",                                                            eigenschappen: ["Onafhankelijk", "Rustig", "Loyaal", "Kalm"] },
  medium_extra_huisMet_veel:        { naam: "Standaard Poedel",             dogSlug: "poodle/standard",          beschrijving: "De standaard poedel is een van de slimste honden ter wereld. Hij leert snel, is atletisch en dol op leren.",                                                               eigenschappen: ["Intelligent", "Atletisch", "Trainbaar", "Vrolijk"] },
  medium_extra_appMet_minimaal:     { naam: "Boston Terriër",               dogSlug: "terrier/boston",           beschrijving: "De boston terriër is compact, vriendelijk en past goed in een appartement. Hij houdt van spelen maar is ook rustig.",                                                      eigenschappen: ["Vriendelijk", "Compact", "Rustig", "Speels"] },
  medium_extra_appMet_veel:         { naam: "Nova Scotia Duck Tolling Retriever", dogSlug: "retriever/flatcoated", beschrijving: "De tolling retriever is energiek, slim en houdt van intensief trainen. Hij heeft een actief baasje nodig.",                                                             eigenschappen: ["Energiek", "Slim", "Trainbaar", "Actief"] },
  medium_extra_appZonder_minimaal:  { naam: "Bull Terriër",                 dogSlug: "terrier/bull",             beschrijving: "De bull terriër is vrolijk, eigenwijs en vol energie. Hij houdt van spelen en lange wandelingen.",                                                                          eigenschappen: ["Vrolijk", "Eigenwijs", "Speels", "Sterk"] },
  medium_extra_appZonder_veel:      { naam: "Staffordshire Bull Terriër",   dogSlug: "terrier/staffordshire",    beschrijving: "De staffie is vol liefde voor zijn gezin en houdt van trainen. Hij is sterk maar ook ongelooflijk zacht van karakter.",                                                    eigenschappen: ["Liefdevol", "Sterk", "Trainbaar", "Loyaal"] },

  // ── Klein + 1 lange wandeling ──
  klein_lang_huisZonder_minimaal:   { naam: "Chihuahua",                    dogSlug: "chihuahua",                beschrijving: "De chihuahua is klein maar dapper. Hij is loyaal aan zijn baasje en past perfect in een huis zonder tuin.",                                                                 eigenschappen: ["Klein", "Dapper", "Loyaal", "Alert"] },
  klein_lang_huisZonder_veel:       { naam: "Jack Russell Terriër",         dogSlug: "terrier/russell",          beschrijving: "De jack russell is klein maar vol leven. Hij leert snel, houdt van trucs en heeft altijd zin in avontuur.",                                                                eigenschappen: ["Energiek", "Slim", "Grappig", "Avontuurlijk"] },
  klein_lang_huisMet_minimaal:      { naam: "Cavalier King Charles Spaniël",dogSlug: "spaniel/cavalier",         beschrijving: "De cavalier is zacht, liefdevol en houdt van rustige wandelingen. Perfect voor gezinnen en ouderen.",                                                                      eigenschappen: ["Zacht", "Lief", "Rustig", "Sociaal"] },
  klein_lang_huisMet_veel:          { naam: "Dwergschnauzer",               dogSlug: "schnauzer/miniature",      beschrijving: "De dwergschnauzer is slim, leergierig en houdt van actief bezig zijn. Hij is uitstekend te trainen.",                                                                     eigenschappen: ["Slim", "Leergierig", "Alert", "Trainbaar"] },
  klein_lang_appMet_minimaal:       { naam: "Maltezer",                     dogSlug: "maltese",                  beschrijving: "De maltezer is een klein, zacht hondje dat dol is op knuffelen. Perfect voor een appartement met lift.",                                                                   eigenschappen: ["Klein", "Zacht", "Lief", "Rustig"] },
  klein_lang_appMet_veel:           { naam: "Papillon",                     dogSlug: "papillon",                 beschrijving: "De papillon is klein maar heel leergierig. Hij houdt van trainen, presteert goed op sportwedstrijden en is zeer intelligent.",                                             eigenschappen: ["Intelligent", "Leergierig", "Alert", "Energiek"] },
  klein_lang_appZonder_minimaal:    { naam: "Pekinees",                     dogSlug: "pekinese",                 beschrijving: "De pekinees is koninklijk, rustig en erg onafhankelijk. Hij houdt van zijn eigen tempo en weinig drukte.",                                                                  eigenschappen: ["Rustig", "Onafhankelijk", "Koninklijk", "Waardig"] },
  klein_lang_appZonder_veel:        { naam: "Toy Poedel",                   dogSlug: "poodle/toy",               beschrijving: "De toy poedel is klein, slim en leert heel snel. Hij houdt van trainen en presteert goed in hondensport.",                                                                eigenschappen: ["Slim", "Klein", "Trainbaar", "Energiek"] },

  // ── Klein + 2/3 medium wandelingen ──
  klein_medium_huisZonder_minimaal: { naam: "Havanezer",                    dogSlug: "havanese",                 beschrijving: "De havanezer is vrolijk, zacht en dol op mensen. Hij is aanpasbaar en past goed in een huis zonder tuin.",                                                                 eigenschappen: ["Vrolijk", "Zacht", "Sociaal", "Aanpasbaar"] },
  klein_medium_huisZonder_veel:     { naam: "Yorkshire Terriër",            dogSlug: "terrier/yorkshire",        beschrijving: "De yorkshire terriër is klein maar dapper en leergierig. Hij houdt van trainen en is altijd alert.",                                                                       eigenschappen: ["Dapper", "Leergierig", "Alert", "Energiek"] },
  klein_medium_huisMet_minimaal:    { naam: "Shih Tzu",                     dogSlug: "shihtzu",                  beschrijving: "De shih tzu is lief, rustig en houdt van aandacht. Hij is prima tevreden met korte wandelingen en veel knuffels.",                                                         eigenschappen: ["Lief", "Rustig", "Aanhalig", "Klein"] },
  klein_medium_huisMet_veel:        { naam: "Corgi",                        dogSlug: "corgi/cardigan",           beschrijving: "De corgi is vrolijk, slim en verrassend actief. Hij houdt van trainen en is perfect voor actieve baasjes.",                                                                eigenschappen: ["Vrolijk", "Slim", "Actief", "Loyaal"] },
  klein_medium_appMet_minimaal:     { naam: "Mopshond",                     dogSlug: "pug",                      beschrijving: "De mopshond is gezellig en rustig. Hij houdt van zijn baasje en is perfect voor een appartement.",                                                                         eigenschappen: ["Gezellig", "Rustig", "Grappig", "Liefdevol"] },
  klein_medium_appMet_veel:         { naam: "Italiaanse Windhond",          dogSlug: "greyhound/italian",        beschrijving: "De italiaanse windhond is elegant, snel en leergierig. Klein van formaat maar groot van karakter.",                                                                        eigenschappen: ["Elegant", "Snel", "Leergierig", "Gevoelig"] },
  klein_medium_appZonder_minimaal:  { naam: "Franse Bulldog",               dogSlug: "bulldog/french",           beschrijving: "De franse bulldog is relaxed, grappig en perfect voor een appartement. Hij heeft weinig beweging nodig.",                                                                 eigenschappen: ["Relaxed", "Grappig", "Gezellig", "Rustig"] },
  klein_medium_appZonder_veel:      { naam: "Dwergpinscher",                dogSlug: "pinscher/miniature",       beschrijving: "De dwergpinscher is klein, alert en vol energie. Hij houdt van actieve trainingssessies en is zeer leergierig.",                                                           eigenschappen: ["Alert", "Energiek", "Leergierig", "Dapper"] },

  // ── Klein + 2 medium + 1 hele lange ──
  klein_extra_huisZonder_minimaal:  { naam: "Lhasa Apso",                   dogSlug: "lhasa",                    beschrijving: "De lhasa apso is rustig, onafhankelijk en houdt van zijn eigen tempo. Hij past goed in een huis zonder tuin.",                                                             eigenschappen: ["Rustig", "Onafhankelijk", "Trots", "Loyaal"] },
  klein_extra_huisZonder_veel:      { naam: "Teckel",                       dogSlug: "dachshund",                beschrijving: "De teckel is koppig, nieuwsgierig en dol op snuffelen. Hij is slim en houdt van uitdagende spelletjes.",                                                                  eigenschappen: ["Koppig", "Slim", "Nieuwsgierig", "Speels"] },
  klein_extra_huisMet_minimaal:     { naam: "Bichon Frisé",                 dogSlug: "frise/bichon",             beschrijving: "De bichon frisé is vrolijk, lief en houdt van zijn gezin. Hij is rustig genoeg voor een huisbaasje.",                                                                     eigenschappen: ["Vrolijk", "Lief", "Speels", "Sociaal"] },
  klein_extra_huisMet_veel:         { naam: "Shetland Sheepdog",            dogSlug: "sheepdog/shetland",        beschrijving: "De shetland sheepdog is slim, gehoorzaam en dol op trainen. Hij leert razendsnel en houdt van uitdagingen.",                                                              eigenschappen: ["Slim", "Gehoorzaam", "Trainbaar", "Energiek"] },
  klein_extra_appMet_minimaal:      { naam: "Chinese Naakthond",            dogSlug: "mexicanhairless",          beschrijving: "De chinese naakthond is uniek, rustig en erg aanhalig. Hij heeft weinig beweging nodig en is zacht van karakter.",                                                        eigenschappen: ["Uniek", "Rustig", "Aanhalig", "Lief"] },
  klein_extra_appMet_veel:          { naam: "Cairn Terriër",                dogSlug: "terrier/cairn",            beschrijving: "De cairn terriër is avontuurlijk, slim en houdt van trainen. Hij is altijd in voor spelletjes en uitdagingen.",                                                           eigenschappen: ["Avontuurlijk", "Slim", "Speels", "Alert"] },
  klein_extra_appZonder_minimaal:   { naam: "Japanse Spaniël",              dogSlug: "spaniel/japanese",         beschrijving: "De japanse spaniël is rustig, elegant en heel lief. Hij houdt van een rustige omgeving en veel aandacht.",                                                                eigenschappen: ["Rustig", "Elegant", "Lief", "Zacht"] },
  klein_extra_appZonder_veel:       { naam: "West Highland White Terriër",  dogSlug: "terrier/westhighland",     beschrijving: "De westie is dapper, energiek en dol op trainen. Een kleine hond met een groot karakter en veel doorzettingsvermogen.",                                                   eigenschappen: ["Dapper", "Energiek", "Slim", "Vrolijk"] }
};

// ── Vragen definitie ──
const vragen = [
  {
    id: "grootte",
    tekst: "Hoe groot is jouw ideale hond?",
    antwoorden: [
      { label: "Groot",   foto: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&q=80",  waarde: "groot"  },
      { label: "Medium",  foto: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80", waarde: "medium" },
      { label: "Klein",   foto: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?w=400&q=80", waarde: "klein"  }
    ]
  },
  {
    id: "wandeling",
    tekst: "Hoeveel wandelingen wil jij per dag doen?",
    antwoorden: [
      { label: "1 lange wandeling",                 foto: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80", waarde: "lang"   },
      { label: "2 à 3 medium wandelingen",          foto: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&q=80", waarde: "medium" },
      { label: "2 medium + 1 hele lange wandeling", foto: "https://images.unsplash.com/photo-1530143311094-34d807799e8f?w=400&q=80", waarde: "extra"  }
    ]
  },
  {
    id: "woning",
    tekst: "Woon je in een appartement of een huis?",
    antwoorden: [
      { label: "Huis zonder tuin",        foto: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80", waarde: "huisZonder" },
      { label: "Huis met tuin",           foto: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=80", waarde: "huisMet"    },
      { label: "Appartement met lift",    foto: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80", waarde: "appMet"     },
      { label: "Appartement zonder lift", foto: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80", waarde: "appZonder"  }
    ]
  },
  {
    id: "bezig",
    tekst: "Wil je veel met je hond bezig zijn, zoals trainen?",
    antwoorden: [
      { label: "Minimaal bezig zijn", foto: "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?w=400&q=80", waarde: "minimaal" },
      { label: "Veel bezig zijn",     foto: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&q=80", waarde: "veel"     }
    ]
  }
];

// ── Quiz staat ──
let antwoorden = {};
let stappenGeschiedenis = [];

// ── DOM-elementen ──
const startScherm      = document.getElementById("startScherm");
const quizScherm       = document.getElementById("quizScherm");
const resultaatScherm  = document.getElementById("resultaatScherm");
const startKnop        = document.getElementById("startKnop");
const terugKnop        = document.getElementById("terugKnop");
const opnieuKnop       = document.getElementById("opnieuKnop");
const vraagTekst       = document.getElementById("vraagTekst");
const antwoordenGrid   = document.getElementById("antwoordenGrid");
const voortgangsBalk   = document.getElementById("voortgangsBalk");
const voortgangsTekst  = document.getElementById("voortgangsTekst");
const rasNaam          = document.getElementById("rasNaam");
const rasAfbeelding    = document.getElementById("rasAfbeelding");
const rasBeschrijving  = document.getElementById("rasBeschrijving");
const rasEigenschappen = document.getElementById("rasEigenschappen");

// ── Toon een vraag ──
function toonVraag(vraagId) {
  const vraag = vragen.find(v => v.id === vraagId);
  if (!vraag) return;

  const huidigeIndex = vragen.findIndex(v => v.id === vraagId);
  const totaal = vragen.length;
  const procent = (huidigeIndex / totaal) * 100;
  voortgangsBalk.style.setProperty("--voortgang", procent + "%");
  voortgangsTekst.textContent = `Vraag ${huidigeIndex + 1} van ${totaal}`;

  vraagTekst.textContent = vraag.tekst;
  antwoordenGrid.innerHTML = "";

  vraag.antwoorden.forEach(antwoord => {
    const kaart = document.createElement("div");
    kaart.className = "antwoordKaart";

    const img = document.createElement("img");
    img.src = antwoord.foto;
    img.alt = antwoord.label;
    img.onerror = () => { img.style.display = "none"; };
    kaart.appendChild(img);

    const label = document.createElement("span");
    label.className = "antwoordLabel";
    label.textContent = antwoord.label;
    kaart.appendChild(label);

    kaart.addEventListener("click", () => kiesAntwoord(vraag.id, antwoord.waarde));
    antwoordenGrid.appendChild(kaart);
  });

  terugKnop.classList.toggle("verborgen", stappenGeschiedenis.length === 0);
}

// ── Verwerk gekozen antwoord ──
function kiesAntwoord(vraagId, waarde) {
  stappenGeschiedenis.push(vraagId);
  antwoorden[vraagId] = waarde;

  const huidigeIndex = vragen.findIndex(v => v.id === vraagId);
  const volgendeVraag = vragen[huidigeIndex + 1];

  if (volgendeVraag) {
    toonVraag(volgendeVraag.id);
  } else {
    bepaalResultaat();
  }
}

// ── Zoek het ras op basis van de 4 antwoorden ──
function bepaalResultaat() {
  const sleutel = `${antwoorden.grootte}_${antwoorden.wandeling}_${antwoorden.woning}_${antwoorden.bezig}`;
  const ras = uitkomsten[sleutel];
  if (ras) {
    toonResultaat(ras);
  }
}

// ── Haal een echt ras-plaatje op via de Dog CEO API ──
async function haalRasFoto(ras) {
  try {
    const response = await fetch(`https://dog.ceo/api/breed/${ras.dogSlug}/images/random`);
    const data = await response.json();
    if (data.status === "success") {
      return data.message; // URL van de foto
    }
  } catch (e) {
    // Netwerk-fout — gebruik fallback
  }
  return null;
}

// ── Toon het resultaat ──
async function toonResultaat(ras) {
  // Vul alvast de tekst in
  rasNaam.textContent = ras.naam;
  rasBeschrijving.textContent = ras.beschrijving;

  // Laadstatus tonen terwijl de foto opgehaald wordt
  rasAfbeelding.src = "";
  rasAfbeelding.alt = ras.naam;
  rasAfbeelding.style.opacity = "0.3";

  // Eigenschappen chips
  rasEigenschappen.innerHTML = "";
  ras.eigenschappen.forEach(e => {
    const chip = document.createElement("span");
    chip.className = "eigenschapChip";
    chip.textContent = e;
    rasEigenschappen.appendChild(chip);
  });

  // Schermen wisselen
  quizScherm.classList.add("verborgen");
  resultaatScherm.classList.remove("verborgen");

  // Ras-foto ophalen van Dog CEO API
  const fotoUrl = await haalRasFoto(ras);
  rasAfbeelding.src = fotoUrl || "";
  rasAfbeelding.style.opacity = "1";

  // Als de foto niet laadt, verberg het element netjes
  rasAfbeelding.onerror = () => {
    rasAfbeelding.style.display = "none";
  };
}

// ── Terug-knop ──
function gaTerugNaarVorigeVraag() {
  if (stappenGeschiedenis.length === 0) return;
  const vorigeVraagId = stappenGeschiedenis.pop();
  const huidigeVraagId = vragen[stappenGeschiedenis.length]?.id;
  if (huidigeVraagId) delete antwoorden[huidigeVraagId];
  toonVraag(vorigeVraagId);
}

// ── Opnieuw starten ──
function herstart() {
  antwoorden = {};
  stappenGeschiedenis = [];
  rasAfbeelding.style.display = "";
  resultaatScherm.classList.add("verborgen");
  startScherm.classList.remove("verborgen");
}

// ── Event listeners ──
startKnop.addEventListener("click", () => {
  startScherm.classList.add("verborgen");
  quizScherm.classList.remove("verborgen");
  toonVraag("grootte");
});

terugKnop.addEventListener("click", gaTerugNaarVorigeVraag);
opnieuKnop.addEventListener("click", herstart);
