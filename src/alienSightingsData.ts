export interface AlienSightingCase {
  id: string;
  name: string;
  category: 'Alien Sightings';
  categories?: string[];
  type: 'Point';
  coordinates: {
    lng: number;
    lat: number;
  };
  date: number;
  displayDate: string;
  description: string;
  source: string;
  images: string[];
  submitterName?: string;
  submitterLink?: string;
  socialLink?: string;
}

export const ALIEN_SIGHTINGS_DATA: AlienSightingCase[] = [
  {
    id: "alien-sighting-santilli-autopsy-1995",
    name: "Roswell Recovered Entities & 'Alien Autopsy' Film - Roswell, New Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -104.5230,
      lat: 33.3943
    },
    date: 1947,
    displayDate: "07-08-1947 / 08-28-1995",
    description: "[HISTORIC CONTROVERSY / HOAX RECONSTRUCTION] Following the July 1947 crash retrieval near Corona by the 509th Bomb Group at Roswell Army Air Field, local mortician Glenn Dennis, Sheriff George Wilcox, and witnesses alleged that small non-human bodies with oversized hairless craniums and dark almond eyes were transported to the base hospital for medical examination before transfer to Wright Field. Decades later in 1995, British video entrepreneur Ray Santilli released sensational 16mm black-and-white film footage purporting to show a classified 1947 U.S. military medical autopsy on a recovered Roswell extraterrestrial, broadcast to millions worldwide on Fox. In 2006, director Spyros Melaris and sculptor John Humphreys confessed the footage was staged in a London flat using a latex dummy packed with animal organs, though Santilli maintained it was a reconstruction of damaged original 1947 reels.",
    source: "Roswell Army Air Field 509th Records / Glenn Dennis Testimony / Spyros Melaris & John Humphreys Confessions",
    images: [
      "https://www.youtube.com/watch?v=-kWZ3JPFjm4",
      "https://www.youtube.com/watch?v=GxZItnSe5gY",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Alien_Autopsy_Exhibit_at_UFO_Museum_-_Roswell%2C_New_Mexico.jpg/960px-Alien_Autopsy_Exhibit_at_UFO_Museum_-_Roswell%2C_New_Mexico.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Roswell_UFO_Museum_-_Alien_Autopsy_%286080682876%29.jpg/960px-Roswell_UFO_Museum_-_Alien_Autopsy_%286080682876%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Alien_Autopsy_room%2C_UFO_Museum_in_Roswell.jpg/960px-Alien_Autopsy_room%2C_UFO_Museum_in_Roswell.jpg"
    ]
  },
  {
    id: "alien-sighting-solway-spaceman-1964",
    name: "Solway Firth Spaceman Photograph - Burgh Marsh, Cumbria, UK",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -3.0782,
      lat: 54.9126
    },
    date: 1964,
    displayDate: "05-23-1964",
    description: "[EXPLAINED / IDENTIFIED - ACCIDENTAL OVEREXPOSURE] Firefighter Jim Templeton took three photographs of his five-year-old daughter Elizabeth on Burgh Marsh overlooking the Solway Firth. When Kodak developed the film, the middle picture revealed an enigmatic figure resembling a tall astronaut or spaceman in a white suit with helmet and visor standing behind the child. Templeton swore no one else was present. Photographic analyses by Kodak and modern photojournalists revealed that the figure was Templeton's wife, Annie, who had accidentally stepped into the shot; the bright sunlight overexposed her pale blue dress into white, while her dark hair and angled posture mimicked a visor and backpack.",
    source: "Cumbria Police Archives / Kodak Analysis / BBC News",
    images: [
      "https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/en/6/65/SolwayfirthSpaceman.jpg"
    ]
  },
  {
    id: "alien-sighting-hopkinsville-1955",
    name: "Kelly-Hopkinsville Goblins - Christian County, Kentucky",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -87.4886,
      lat: 36.9692
    },
    date: 1955,
    displayDate: "08-21-1955",
    description: "[UNEXPLAINED / AIR FORCE INVESTIGATED] The Sutton and Taylor families fled to the Hopkinsville police station in panic after a nearly four-hour gun battle with small otherworldly creatures besieging their rural farmhouse. Witnesses described 3.5-foot-tall humanoids with large glowing yellow eyes, talon-like claws, wide slit mouths, and oversized pointed bat-like ears wearing luminous silver metallic skin. Gunfire produced metallic clanging sounds, and when struck, the beings floated or flipped backward rather than falling. Skeptics like Joe Nickell suggested great horned owls defending a nest, but extensive Air Force Project Blue Book investigations and police interviews confirmed the terrified families genuinely believed they were under alien attack.",
    source: "Christian County Sheriff Logs / Project Blue Book Case Files / Isabel Davis & Ted Bloecher",
    images: [
      "https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Hopkinsville_goblin.png/500px-Hopkinsville_goblin.png",
      "https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Kelly-Hopkinsville%28reconstitution%29.png/500px-Kelly-Hopkinsville%28reconstitution%29.png"
    ]
  },
  {
    id: "alien-sighting-atacama-ata-2003",
    name: "Atacama Skeleton ('Ata') - La Noria, Atacama Desert, Chile",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -69.7942,
      lat: -21.4339
    },
    date: 2003,
    displayDate: "10-19-2003",
    description: "[EXPLAINED / DEBUNKED - HUMAN FETAL MUTATION] In 2003, treasure hunter Óscar Muñoz discovered a miniature 6-inch mummified humanoid skeleton wrapped in white cloth inside a leather pouch in the abandoned mining ghost town of La Noria. The specimen exhibited anomalous physical traits: 10 pairs of ribs instead of 12, severe cranial elongation (turricephaly), and advanced bone calcification suggesting an age of 6 to 8 years despite its tiny stature. UFO documentarians touted Ata as extraterrestrial evidence. However, comprehensive 2018 whole-genome DNA sequencing by Stanford University geneticist Garry Nolan proved Ata was a female human fetus of indigenous Chilean descent who possessed rare novel mutations in seven genes associated with dwarfism, scoliosis, and skeletal dysplasia.",
    source: "Stanford Genome Sequencing Study (Nolan et al., 2018) / Genome Research Journal",
    images: [
      "https://images.weserv.nl/?url=https://i.redd.it/2xb42zw23lfh1.jpeg"
    ]
  },
  {
    id: "alien-sighting-travis-walton-1975",
    name: "Travis Walton Alien Entities Encounter - Apache-Sitgreaves, Arizona",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -110.6083,
      lat: 34.3056
    },
    date: 1975,
    displayDate: "11-05-1975",
    description: "[UNEXPLAINED / HIGHLY CORROBORATED] Six forestry crewmen watched in horror as 22-year-old logger Travis Walton was struck by a beam of bluish light from a hovering disk and thrown backward. Terrified, the crew fled, and Walton vanished for five days, prompting a massive police manhunt and murder investigation. Walton reappeared disoriented at a Heber gas station, describing waking inside a curved medical room where he was examined by three short, bald humanoid entities with large domed craniums and enormous dark eyes, followed by encounters with human-appearing entities in helmets. All crew members passed repeated polygraph examinations administered by state polygraph examiners.",
    source: "Navajo County Sheriff Department Records / Travis Walton Encounter Reconstitutions",
    images: [
      "https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Walton%28reconstitution%29.png/500px-Walton%28reconstitution%29.png",
      "https://images.weserv.nl/?url=https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Travis_Walton_Hangar_view.jpg/330px-Travis_Walton_Hangar_view.jpg"
    ]
  },
  {
    id: "alien-sighting-varginha-1996",
    name: "Varginha Alien Entity Encounters - Minas Gerais, Brazil",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -45.4308,
      lat: -21.5514
    },
    date: 1996,
    displayDate: "01-20-1996",
    description: "[UNEXPLAINED / HIGHLY CORROBORATED] Three young women (Liliane Silva, Valquíria Silva, and Kátia Xavier) were walking through an empty lot in Jardim Andere when they encountered a strange bipedal creature cowering by a wall. They described a 5-foot-tall, oily brown-skinned humanoid with large glowing red eyes, three cranial ridges, and extreme apparent distress, accompanied by a strong ammonia-like odor. Brazilian military police and fire departments cordoned off the area, with reports of two entities captured and transferred to regional hospitals and military bases. One responding military officer, Marco Eli Chereze, died mysteriously from severe generalized septic infection shortly after physically handling the creature.",
    source: "Brazilian Military Inquest Records / Ubirajara Rodrigues & Vitório Pacaccini Investigation",
    images: [
      "https://www.youtube.com/watch?v=ERhVhfrbRtw",
      "https://images.weserv.nl/?url=https%3A%2F%2Fexternal-preview.redd.it%2Falien-from-the-varginha-crash-v0-Ga3_lSL6NfBAzdRcK5t2guHbZEtIe_OcNWGtylVlmgQ.jpeg%3Fformat%3Dpjpg%26auto%3Dwebp%26s%3D5fa71df6a1ef57f7470f5e13dd2f1c4b70282777",
      "https://www.youtube.com/watch?v=jJJD5bwEcj0",
      "https://images.weserv.nl/?url=https%3A%2F%2Fexternal-preview.redd.it%2Fallegedly-video-of-varginha-1996-creature-v0-b240YWJteHA4OGRnMZqVeuxJa1u7FMhWdcmXSRCi88iaoBtKHC1Yqn76eDze.png%3Fwidth%3D1080%26crop%3Dsmart%26format%3Dpjpg%26auto%3Dwebp%26s%3D2cefef736e4b14fe1de2892e12a9803372339f81"
    ]
  },
  {
    id: "alien-sighting-kyshtym-alyoshenka-1996",
    name: "Kyshtym Dwarf ('Alyoshenka') - Kaolinovy, Chelyabinsk, Russia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 60.5500,
      lat: 55.7000
    },
    date: 1996,
    displayDate: "05-13-1996",
    description: "[EXPLAINED / DEBUNKED - PREMATURE HUMAN DEFORMITY] In May 1996, an elderly woman named Tamara Prosvirina discovered a living 10-inch creature with an onion-shaped head, large dark eyes, and no navel near the village of Kaolinovy. Prosvirina fed the creature and named it Alyoshenka. After Prosvirina was hospitalized, the creature died and dried into a mummified specimen. Local police investigator Vladimir Bendlin preserved the body and had it examined by local pathologists who suspected non-human origins. However, before definitive genetic sequencing was conducted, the corpse mysteriously vanished from Bendlin's care. Russian geneticists later concluded the specimen was a severely deformed premature human fetus damaged by radiation fallout from the 1957 Mayak nuclear disaster.",
    source: "Kyshtym Police Department Archives / Vladimir Bendlin Investigation / Russian Genetic Registry",
    images: [
      "https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%9A%D1%8B%D1%88%D1%82%D1%8B%D0%BC%D1%81%D0%BA%D0%BE%D0%BC%D1%83_%D0%BA%D0%B0%D1%80%D0%BB%D0%B8%D0%BA%D1%83.jpg/500px-%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA_%D0%9A%D1%8B%D1%88%D1%82%D1%8B%D0%BC%D1%81%D0%BA%D0%BE%D0%BC%D1%83_%D0%BA%D0%B0%D1%80%D0%BB%D0%B8%D0%BA%D1%83.jpg"
    ]
  },
  {
    id: "alien-sighting-zanfretta-1978",
    name: "Zanfretta Reptilian Entity Encounters - Torriglia, Genoa, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 9.1578,
      lat: 44.5156
    },
    date: 1978,
    displayDate: "12-06-1978",
    description: "[UNEXPLAINED / POLICE INVESTIGATED] Italian private security guard Pier Fortunato Zanfretta experienced repeated terrifying encounters in the mountains of Genoa with massive 10-foot-tall reptilian humanoids. Describing green, undulating scaly skin, luminous yellow triangular eyes, spines protruding from their heads, and clawed three-fingered hands, Zanfretta fired five rounds from his service revolver at one creature before falling unconscious. Carabinieri military police arriving on scene discovered Zanfretta in deep shock, along with 9-foot-wide circular horseshoe scorch marks in the grass and large footprint impressions. Under sodium pentothal and regressive hypnosis overseen by doctor Cesare Musatti, Zanfretta recounted being transported inside a luminous craft by entities calling themselves the 'Dargos.'",
    source: "Carabinieri Official Reports / Dr. Cesare Musatti Regressive Hypnosis Records",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fexternal-preview.redd.it%2Fitalian-night-watchman-pier-zanfretta-claimed-that-10-feet-v0-ZUUX1Q-JNgBXU4S-NnKkwST9maMdsYj3NFZWHhsISng.jpg%3Fauto%3Dwebp%26s%3D41f928ce78b66753c5f819f4d538fdf976ec0fe8"
    ]
  },
  {
    id: "alien-sighting-allagash-1976",
    name: "Allagash Waterway Alien Entity Sketches - Eagle Lake, Maine",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -69.3142,
      lat: 46.4389
    },
    date: 1976,
    displayDate: "08-20-1976",
    description: "[UNEXPLAINED / CORROBORATED SKETCHES] During a night canoe trip on Eagle Lake in northern Maine, four art students (twin brothers Jim and Jack Weiner, Charles Foltz, and Charles Rak) signaled a glowing orb with a flashlight, which swiftly accelerated toward them. Following a blinding pulse of light, they found their campfire burned entirely to ashes with hours unaccounted for. Decades later under hypnotic regression, all four men independently drew identical, haunting sketches of slender 4-foot-tall beings with large bulbous heads, dark wrap-around almond eyes, metallic grey skin, and four-fingered hands performing physical examinations, providing some of the most celebrated independent witness drawings in UFO history.",
    source: "Ray Fowler 'The Allagash Abductions' / Dr. Anthony Neves Hypnosis Transcripts",
    images: [
      "https://images.weserv.nl/?url=https://i.redd.it/04r944tg5rsd1.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/dejtgbgg5rsd1.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/pwbiwxkn5rsd1.jpg"
    ]
  },
  {
    id: "alien-sighting-crowley-lam-1918",
    name: "The Entity 'Lam' (Occult Proto-Grey Portrait) - New York City",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "The Occult", "Portals / Stargates"],
    type: "Point",
    coordinates: {
      lng: -73.9973,
      lat: 40.7336
    },
    date: 1918,
    displayDate: "03-01-1918",
    description: "[OCCULT / HISTORICAL PROTO-GREY] In 1918, British occultist Aleister Crowley conducted the Amalantrah Working in New York City, attempting to open multidimensional doorways using ceremonial magic. Crowley produced a portrait drawing of an interdimensional intelligence he claimed to have contacted, named 'Lam' (Tibetan for 'the Way' or 'Path'). The portrait depicts a being with a massive, bald cranium, slender tapered jaw, and slanted elongated eyes that bears an uncanny resemblance to the modern archetype of the Grey alien, drawn nearly four decades before the Betty and Barney Hill incident and the birth of modern ufology.",
    source: "The Equinox III:1 / Kenneth Grant 'The Magical Revival' (1972)",
    images: [
      "https://images.weserv.nl/?url=https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Supposed_channeled_entity_by_occultist_crowley.jpg/330px-Supposed_channeled_entity_by_occultist_crowley.jpg"
    ]
  },
  {
    id: "alien-sighting-skinny-bob",
    name: "Skinny Bob (1942 Louisiana Disc Crash Retrieval)",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -93.7502,
      lat: 32.5252
    },
    date: 1942,
    displayDate: "04-01-1942",
    description: "[UNEXPLAINED / HIGHLY DEBATED LEAK] Famous series of leaked film reels uploaded to YouTube in 2011 by anonymous user 'ivan0135,' purporting to show classified archival footage of a live Extraterrestrial Biological Entity (EBE) nicknamed 'Skinny Bob.' The archive features 'Tin Bird' (a flying saucer crash site in wooded terrain), 'Flying Twin' (aerial photo reconnaissance from an Army Air Forces F-2 / Beechcraft Model 18), EBE height measurements, and close-up footage of the grey alien wearing a turtleneck-like garment with expressive facial blinks. Archival and FOIA research links the footage lore to a 1942 crash retrieval in Louisiana, corroborated by FBI Director J. Edgar Hoover's handwritten July 1947 memo ('in the La. case, the Army grabbed it and would not let us have it for cursory information') and the Cantwell S-Aircraft memo. Forensic debates continue between digital video effects analysts identifying Boris FX 'Sapphire Film Damage' noise overlays and proponents arguing the underlying entity animation and vintage optical artifacts predate modern accessible CGI.",
    source: "ivan0135 Leaked Archive / FBI Hoover 'La. Case' Memo (1947) / Cantwell S-Aircraft Document / Area52 Forensics",
    images: [
      "https://www.youtube.com/watch?v=8H3oZwBQ9Bc",
      "https://images.weserv.nl/?url=https://skinnybob.info/media/youtube/thumbnails/3.jpg",
      "https://images.weserv.nl/?url=https://skinnybob.info/media/youtube/thumbnails/4.jpg",
      "https://images.weserv.nl/?url=https://skinnybob.info/media/youtube/thumbnails/1.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/pdvmopvvx3391.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/63bzsj0hx3391.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/7ools34pz3391.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/e7o4awsyz3391.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/3l145e7d04391.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/snj1aa8h34391.jpg"
    ]
  },
  {
    id: "alien-sighting-kumburgaz-2007",
    name: "Kumburgaz UFO Cockpit Entities Footage - Sea of Marmara, Turkey",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: 28.4680,
      lat: 41.0340
    },
    date: 2007,
    displayDate: "05-13-2007",
    description: "[UNEXPLAINED / SCIENTIFICALLY EXAMINED] Extensive series of 200–600x optical telephoto night-vision video footage captured between 2007 and 2009 by night watchman Yalcin Yalman along the coastline of Kumburgaz, Turkey, overlooking the Sea of Marmara. The stabilized telephoto footage reveals a metallic, elliptical disc-shaped craft hovering silently over the water, featuring a wide illuminated cockpit window inside of which the distinct heads and shoulders of two extraterrestrial humanoid entities are visible. The footage was extensively analyzed frame-by-frame by the SIRIUS UFO Space Sciences Research Center and the Scientific and Technological Research Council of Turkey (TÜBİTAK), which concluded the recordings were genuine physical objects in optical space rather than CGI, scale models, or double-exposure tricks.",
    source: "TÜBİTAK Forensic Analysis / SIRIUS UFO Space Sciences Research Center / Haktan Akdoğan",
    images: [
      "https://www.youtube.com/watch?v=0my1weBD67w"
    ]
  },
  {
    id: "alien-sighting-ariel-school-1994",
    name: "Ariel School Telepathic Humanoids Encounter - Ruwa, Zimbabwe",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 31.2464,
      lat: -17.8928
    },
    date: 1994,
    displayDate: "09-16-1994",
    description: "[UNEXPLAINED / MASS EYEWITNESS CORROBORATION] During morning recess at the private Ariel School in Ruwa, sixty-two schoolchildren aged 6 to 12 witnessed a large silver disc and several smaller craft land in the rough grassland just beyond the schoolyard fence. One or two slender humanoid figures clad in shiny black one-piece suits, with long black hair, thin necks, and enormous almond-shaped black eyes, emerged from the craft and glided across the grass. The children experienced overwhelming telepathic communication warning of environmental catastrophe and technological devastation. Harvard University psychiatry department chair Dr. John E. Mack and BBC reporter Tim Leach interviewed the children extensively on site, concluding that the children displayed authentic trauma symptoms and were reporting genuine perceptual reality.",
    source: "Dr. John E. Mack (Harvard University) Field Interviews / Cynthia Hind African UFO Research",
    images: [
      "https://www.youtube.com/watch?v=gRtp_jUCq0o",
      "https://i.imgur.com/reGFXWp.png",
      "https://i.imgur.com/io3NHj4.png",
      "https://i.imgur.com/Q5k1Niu.png",
      "https://i.imgur.com/ppLEwj1.png",
      "https://i.imgur.com/s8HYxER.png",
      "https://i.imgur.com/dQtQwgU.png",
      "https://i.imgur.com/rC41mKU.png",
      "https://i.imgur.com/zyZ6kT6.png",
      "https://i.imgur.com/kdBAqeP.jpg",
      "https://i.imgur.com/boXuDKG.png",
      "https://i.imgur.com/Mp1sCyl.jpg",
      "https://i.imgur.com/TkDyyTQ.png",
      "https://i.imgur.com/U9aucbg.png",
      "https://i.imgur.com/OC1fOT5.png",
      "https://i.imgur.com/i2TAVMC.png",
      "https://i.imgur.com/ThKAQ1Z.png",
      "https://i.imgur.com/hMwCdI5.png",
      "https://i.imgur.com/6IohltX.png",
      "https://i.imgur.com/OClswJx.png",
      "https://i.imgur.com/jA3EJMG.png",
      "https://i.imgur.com/hD5IkA8.png",
      "https://i.imgur.com/QxMHBNr.png",
      "https://i.imgur.com/MxmxhS5.png",
      "https://i.imgur.com/pUnhO94.png",
      "https://i.imgur.com/qget8SM.png",
      "https://i.imgur.com/tHxWiuv.png",
      "https://i.imgur.com/jOzlbk4.png",
      "https://i.imgur.com/8MOgR64.png",
      "https://i.imgur.com/YmdpBNr.jpg",
      "https://i.imgur.com/S3KcZbe.png",
      "https://i.imgur.com/AdrWzCG.png",
      "https://i.imgur.com/vnvTF74.png",
      "https://i.imgur.com/LLyTVzY.jpg",
      "https://i.imgur.com/p7uNLDh.jpg",
      "https://i.imgur.com/JFlBP3P.jpg",
      "https://i.imgur.com/CzokMI5.png",
      "https://i.imgur.com/D8JqfFR.png",
      "https://i.imgur.com/Zmpir3j.png",
      "https://i.imgur.com/hE5CBI4.png",
      "https://i.imgur.com/DxIvQKk.png",
      "https://i.imgur.com/4SXbBDK.png",
      "https://i.imgur.com/T9aHb2P.png",
      "https://i.imgur.com/fvGAVge.png",
      "https://i.imgur.com/6uPPTa6.png",
      "https://i.imgur.com/ua4pm3v.png",
      "https://i.imgur.com/RLujrpU.png",
      "https://i.imgur.com/ZZavyMV.png",
      "https://i.imgur.com/faWUMmc.png",
      "https://i.imgur.com/Iw1AJ86.png",
      "https://i.imgur.com/jGbCHaN.png",
      "https://i.imgur.com/F7HlF9f.jpg",
      "https://i.imgur.com/FGCxoW6.png",
      "https://i.imgur.com/MNe8lQa.png",
      "https://i.imgur.com/DBmFXwp.png",
      "https://i.imgur.com/w7sJDLT.png",
      "https://i.imgur.com/q3jFMHB.png",
      "https://i.imgur.com/j0OkUuy.png",
      "https://i.imgur.com/g0zMHSR.png",
      "https://i.imgur.com/Yjx04bk.png",
      "https://i.imgur.com/CA5oeQv.png",
      "https://i.imgur.com/9TNHVLR.png",
      "https://i.imgur.com/4YX0McQ.png",
      "https://i.imgur.com/T1HYuFa.jpg",
      "https://i.imgur.com/lWBdtyK.png",
      "https://i.imgur.com/X6DkxhC.jpg",
      "https://i.imgur.com/739aDya.png",
      "https://i.imgur.com/Tijvlua.png",
      "https://i.imgur.com/tq307Ma.png",
      "https://i.imgur.com/pwfUJOd.jpg",
      "https://i.imgur.com/QebQ0XY.png",
      "https://i.imgur.com/lSMtS30.png",
      "https://i.imgur.com/gjQAkyZ.png",
      "https://i.imgur.com/AB6Uu3D.png",
      "https://i.imgur.com/eIZRNy2.png",
      "https://i.imgur.com/YIM3DN7.png",
      "https://i.imgur.com/n6wJUly.png",
      "https://i.imgur.com/zaDMGhv.png",
      "https://i.imgur.com/w9fFM6h.png",
      "https://i.imgur.com/2tpR7dC.jpg",
      "https://i.imgur.com/ksnEC9e.png",
      "https://i.imgur.com/8zXv9qp.jpg",
      "https://i.imgur.com/OheMVbP.jpg",
      "https://i.imgur.com/yZXFG0g.png",
      "https://i.imgur.com/FLKdYSV.png",
      "https://i.imgur.com/npachwz.jpg",
      "https://i.imgur.com/u08NXA5.png",
      "https://i.imgur.com/4oMnDO9.png",
      "https://i.imgur.com/HGNkXC0.png"
    ]
  },
  {
    id: "alien-sighting-valensole-1965",
    name: "Valensole Humanoid Encounter & Paralysis - Valensole, France",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 5.9839,
      lat: 43.8378
    },
    date: 1965,
    displayDate: "07-01-1965",
    description: "[UNEXPLAINED / PHYSICAL TRACE CORROBORATION] Lavender farmer Maurice Masse walked into his field at dawn and discovered an egg-shaped metallic craft resting on six legs, alongside two small humanoid entities about 3.5 feet tall with oversized, hairless heads, slit mouths, and large slanted eyes. When Masse approached to within twenty feet, one of the entities aimed a small black tube at him, rendering Masse completely paralyzed while remaining fully conscious. The beings climbed inside through a sliding hatch and the craft departed silently at tremendous speed. French National Gendarmerie investigators found a damp central depression and hardened calcinated soil where lavender refused to grow for a decade, while Masse suffered from profound lethargy and sleeping sickness for months following the event.",
    source: "French National Gendarmerie Case File / GEPAN Archive / Aimé Michel Investigation",
    images: [
      "https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/8/8d/Valensole_humanoid.png",
      "https://images.weserv.nl/?url=https://i.redd.it/u8ehgxwzcl5g1.jpg"
    ]
  },
  {
    id: "alien-sighting-socorro-1964",
    name: "Socorro Egg Craft & Occupant Encounter (Lonnie Zamora) - Socorro, New Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -106.8978,
      lat: 34.0425
    },
    date: 1964,
    displayDate: "04-24-1964",
    description: "[UNEXPLAINED / PHYSICAL TRACE CORROBORATION] On April 24, 1964, while pursuing a speeding vehicle south of Socorro, Police Sergeant Lonnie Zamora heard an explosive roar and observed bluish-orange flame in the desert. Driving up an isolated gravel road toward an arroyo, Zamora discovered a smooth, shiny whitish-aluminum egg-shaped craft resting on four angled landing gear struts. Standing beside the vehicle were two small humanoid figures (approximate size of small adults or children) dressed in white coveralls. As Zamora approached on foot, he observed a prominent red crescent-and-arrow insignia emblazoned upon the fuselage. The two entities entered the craft, which ignited with a roar and upward blast of blue flame, levitated, and flew away silently at tremendous velocity over the desert hills. Immediate on-site investigation by New Mexico State Police Officer Ted Jordan, the FBI, and Air Force Project Blue Book scientific consultant Dr. J. Allen Hynek documented four deeply pressed wedge-shaped landing gear depressions forming an irregular trapezoid, burned greasewood brush, and scorched soil, making Socorro one of Project Blue Book's most famous and scientifically validated 'Unidentified' close encounter cases.",
    source: "Project Blue Book Official Archive / FBI Declassified Memo / Dr. J. Allen Hynek Case File",
    images: [
      "https://images.weserv.nl/?url=https://i.redd.it/9o0x5x80dl5g1.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Lonnie_Zamora-tuig_van_24_April_1964_te_Secorro%2C_NM%2C_a.jpg/500px-Lonnie_Zamora-tuig_van_24_April_1964_te_Secorro%2C_NM%2C_a.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/u8ehgxwzcl5g1.jpg",
      "https://www.youtube.com/watch?v=4ZkRTFqoLqM"
    ]
  },
  {
    id: "alien-sighting-nazca-tridactyl-2017",
    name: "Nazca Tridactyl Mummies & Implants - Nazca & Palpa, Ica, Peru",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -74.9328,
      lat: -14.8359
    },
    date: 2017,
    displayDate: "06-15-2017",
    description: "[CONTROVERSIAL / SCIENTIFICALLY DEBATED - ANOMALOUS BIOLOGICALS] Discovered in subterranean desert cave systems between Nazca and Palpa, Peru, the Nazca mummies represent a collection of desiccant-preserved, diatomaceous earth-coated humanoid and reptilian-like corpses possessing three elongated fingers and three toes (tridactyly), elongated craniums, and subdermal metal implants composed of silver, copper, and osmium alloys. The collection includes larger human-scale specimens (such as 'Maria', carbon-dated to ~240–400 CE) as well as distinct small 60 cm upright bipedal specimens ('Josefina', 'Alberto', 'Suyay', and 'Joy'), several of which show intact internal oviducts holding biological eggs on CT scans. Medical imaging (CT/fluoroscopy), 3D DICOM reconstructions, and paleo-DNA sequencing by independent forensic specialists, the San Luis Gonzaga National University of Ica (UNICA), and the Inkarri Cultural Institute have fueled global debate between claims of unprecedented non-human biological species and assertions of modified archaeological remains.",
    source: "Inkarri Cultural Institute / UNICA Forensic Investigation / Mexican Congressional Hearings (2023)",
    images: [
      "https://images.weserv.nl/?url=https://i.redd.it/bcrsqvb5yjkh1.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/a9x1h5c5yjkh1.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/th5vpxb5yjkh1.jpg",
      "https://images.weserv.nl/?url=https://i.redd.it/l60wy3c5yjkh1.jpg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fexternal-preview.redd.it%2Fmedical-scans-of-the-new-tridactyl-v0-aTFuOTFmdWI2bGtoMcIryHGQ2P4g2Wm-zlKorDi-CphFyWQZp8v2C29LIhbZ.png%3Fwidth%3D1080%26crop%3Dsmart%26format%3Dpjpg%26auto%3Dwebp%26s%3Dea37bd380b1ef0d08696650b64078cf2d89ae94e",
      "https://images.weserv.nl/?url=https%3A%2F%2Fexternal-preview.redd.it%2Fdicom-files-of-suyay-are-now-available-for-research-v0-ZjY4b2w0bzZ6eW9oMQ4Q4xZWNaKp_MdPrYDgEttrBuNrDlhruo3kqu9ikVPJ.png%3Fwidth%3D1080%26crop%3Dsmart%26format%3Dpjpg%26auto%3Dwebp%26s%3D352c01b9e2ac1b5d8f2086f9efe98ee776f84d63",
      "https://images.weserv.nl/?url=https%3A%2F%2Fexternal-preview.redd.it%2Fdicom-files-for-the-insectoid-humanoid-specimen-known-as-v0-NjFxY2FtdWZpZW1oMe7zw4TS2YgoxPoOzn1I_46iDHCWlSYZVm2y7A2dmBit.png%3Fformat%3Dpjpg%26auto%3Dwebp%26s%3D9d5a29d612494de5a9d236856c186305ab0eb43f",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Wiki_JM.jpg/500px-Wiki_JM.jpg",
      "https://www.youtube.com/watch?v=SA4WOZH2cZg"
    ]
  },
  {
    id: "alien-sighting-beavercreek-1973",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/beavercreek",
    name: "Beavercreek Humanoids Encounter - Xenia & Beavercreek, Ohio",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -84.0633,
      lat: 39.7289
    },
    date: 1973,
    displayDate: "10-16-1973",
    description: "[CONTROVERSIAL / LOCAL FLAP & ALLEGED HOAX] On the night of October 16, 1973, amidst the massive October 1973 national UFO wave, multiple motorists along the U.S. 35 Xenia bypass reported three silver-clad humanoid figures lurking in the darkness with antenna-like cranial projections and flashing red lights. While local police and newspapers swiftly branded the encounter a pre-Halloween student prank, alternative researchers point out the extraordinary timing matching dozens of genuine Close Encounters of the Third Kind across Ohio and Mississippi during the exact same 48-hour window, suggesting military-intelligence damage control or diversionary cover stories.",
    source: "Dayton Daily News / CBS Evening News (Walter Cronkite) / NICAP Files / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0d5c0e40-445f-40f6-ba6c-e768f45fbf0f_808x517.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!tCYJ!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F756bc140-116a-459d-893e-0ff802550089_556x831.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!iJxu!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F19b9dc55-285f-4264-b5ba-7f3108bd5c73_598x288.png"
    ]
  },
  {
    id: "alien-sighting-merida-2005",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/merida-alien",
    name: "Mérida Light Pole Alien Grab - Mérida, Yucatán, Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -89.5926,
      lat: 20.9674
    },
    date: 2005,
    displayDate: "03-20-2005",
    description: "[CHILLING CLOSE ENCOUNTER / PHYSICAL INTERACTION VIDEO] At 2:00 a.m. in Fraccionamiento del Parque, Mérida, youth José Alonso Herrera was recording his friends playing street soccer when David Espada approached a light pole to retrieve the ball. A dark, non-human entity suddenly reached out from behind the pole and grabbed Espada with an intensely frigid, clawed hand. Herrera zoomed his cellphone camera directly onto the pole as a bulbous-headed, large-eyed entity peeked out. Broadcast across Latin America on Otro Rollo and investigated by Jaime Maussan and Santiago Yturria, the footage remains one of Mexico's most unsettling physical entity recordings.",
    source: "Otro Rollo (Televisa) / Jaime Maussan / Santiago Yturria / MUFON UFO Journal No. 454 / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5pmb!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F85e9c773-5080-4c61-85b4-8a5fe0079234_1807x1324.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!m7H8!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fd7c360a7-0b31-450a-b021-2665f411a640_555x368.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!mEpx!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fdd42f3e7-5436-4ca7-bd1f-27d2ed2a4670_1801x1312.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5pmb!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F85e9c773-5080-4c61-85b4-8a5fe0079234_1807x1324.png"
    ]
  },
  {
    id: "alien-sighting-ronnie-hill-1967",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/ronnie-hill",
    name: "Ronnie Hill Silver-Suited Entity & Landed UFO - Oriental, North Carolina",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -76.6908,
      lat: 35.0321
    },
    date: 1967,
    displayDate: "07-21-1967",
    description: "[HISTORIC CONTACTEE PHOTOGRAPH / PHYSICAL OCCUPANT] On July 21, 1967, 14-year-old Ronnie Hill captured an astonishing color photograph of a 3.5-foot humanoid entity wearing a seamless, reflective silver pressurized flight suit standing in a North Carolina field before a landed luminous disc. Hill's firsthand letter and technical flight diagrams submitted to UFO researchers described an intense ozone odor and a thirty-minute telepathic and observational standoff before the craft ascended vertically at hypersonic velocity.",
    source: "Ronnie Hill Firsthand Letter & Diagrams / Flying Saucers-UFO Reports / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1a5826eb-1d2e-4650-be39-5b1dd5ff1f1e_1402x997.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Z5mC!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F1a54d298-cca1-43ed-96c2-0434c6a7aba9_1600x1561.tif",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!RW_Q!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F6a3ad461-5ec8-464e-8771-54ac42a841f6_1963x1240.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!64Zy!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fa6e28360-785c-4ad5-97ed-0043ae242302_1593x943.png"
    ]
  },
  {
    id: "alien-sighting-monte-verrugoli-1976",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/monte-verrugoli",
    name: "Monte Verrugoli Humanoid Photograph - La Spezia, Liguria, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 9.8,
      lat: 44.1333
    },
    date: 1976,
    displayDate: "10-24-1976",
    description: "[EUROPEAN PHYSICAL EVIDENCE / LIGURIAN FLAP] Captured on the forested ridges of Monte Verrugoli overlooking the naval port of La Spezia, this photograph reveals a bizarre, biomechanical humanoid entity lurking amidst Mediterranean brush. Investigated extensively by the Centro Ufologico Nazionale (CUN), the encounter coincided with high-frequency electromagnetic radar blackouts at nearby Italian military installations and multiple reports of luminous submerged transmedium craft navigating the Gulf of Genoa.",
    source: "Il Secolo XIX / Centro Ufologico Nazionale (CUN) / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!8H5-!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fe725e429-5bbf-4e20-a229-a267ba4fa9fb_1073x869.webp",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!LnPg!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F2eafeff3-425e-49f3-a845-d0bc671ed243_730x490.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!8H5-!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fe725e429-5bbf-4e20-a229-a267ba4fa9fb_1073x869.webp",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!GKzj!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fe55bc6b9-2b6e-4ca4-9e0c-d09645a60662_1090x766.png"
    ]
  },
  {
    id: "alien-sighting-martian-kings-1897",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/martian-kings",
    name: "1897 Martian King Photographs - London, England",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -0.1381,
      lat: 51.4613
    },
    date: 1897,
    displayDate: "1897",
    description: "[VICTORIAN ESOTERIC ANOMALY / EARLY CE3] Dating from the worldwide Great Airship wave of 1897, these obscure Victorian plate photographs by Charles West and J. Evans Starling capture bizarre elongated, crown-headed entities labeled 'Martian Kings'. Circulated within secretive London occult and Theosophical lodges, researchers argue whether the images document pre-cinematic optical trickery or early photographic evidence of interdimensional contactees operating decades before the modern saucer era.",
    source: "Charles West & J. Evans Starling Archives / Victorian Occult Society / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6f0ca577-db75-4867-bc60-2eeb1ae6501e_1690x1651.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!wD6Q!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F2fea1c01-7918-48c2-9e73-1c89b355e4ab_959x1355.webp",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Amx8!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fcd787570-3e77-4fb6-9399-7f6df0e2e2fa_859x302.webp",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!gK3T!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F79913331-1ea0-4fbc-a2b4-33e64cdb6b82_588x1218.png"
    ]
  },
  {
    id: "alien-sighting-marcahuasi-1982",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/marcahuasi",
    name: "Marcahuasi Plateau Alien Entity - Lima Region, Peru",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Portals / Stargates", "Megaliths / Structures"],
    type: "Point",
    coordinates: {
      lng: -76.5667,
      lat: -11.7833
    },
    date: 1982,
    displayDate: "04-12-1982",
    description: "[INTERDIMENSIONAL STARGATE ENTITY] Located on the high-altitude, four-thousand-meter volcanic plateau of Marcahuasi—renowned for its cyclopean megalithic head carvings and energy vortexes—this photograph captures a luminous, elongated humanoid entity materializing among the stone formations. Investigated by esotericists and alternative archaeologists, Marcahuasi is revered as an ancient portal where extraterrestrial beings and pre-diluvian Masma culture initiates traverse dimensions.",
    source: "Dr. Daniel Ruzo Expedition Records / IPRI Peru / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Gk12!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F50c5c424-90cf-4e3d-95ca-a0a7edef02ad_1263x871.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!8gGq!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fa3c994b2-cd2b-4be3-8d14-f85a3ae54f5a_300x431.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Gk12!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F50c5c424-90cf-4e3d-95ca-a0a7edef02ad_1263x871.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!cMpp!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F81a6bc0a-b2b4-4ceb-89d2-595ff36be45b_1293x1702.png"
    ]
  },
  {
    id: "alien-sighting-lake-travis-2007",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/lake-travis",
    name: "Lake Travis Humanoid Sighting - Austin, Texas",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -97.915,
      lat: 30.3958
    },
    date: 2007,
    displayDate: "06-15-2007",
    description: "[SUBMERGED BASES & AQUATIC HUMANOIDS] Witnesses along the limestone cliffs of Lake Travis near Austin captured photographic evidence of an anomalous, pale humanoid figure emerging from the secluded shoreline waters. The sighting fuels long-standing Texas folklore regarding subterranean cavern networks connecting subterranean aquifers, underwater UFO bases (USOs), and anomalous military research conducted beneath the Texas Hill Country.",
    source: "Texas UFO Network / MUFON Texas Reports / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!ZBMq!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F21613475-bb90-40b2-91f5-1a15f178e81d_792x488.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!CBSs!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F8342a7e6-0e47-420d-8bde-0ce274be7487_792x488.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!u-Y7!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F81b6b6eb-7445-47e9-903e-a392be49fadd_400x246.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!ZBMq!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F21613475-bb90-40b2-91f5-1a15f178e81d_792x488.jpeg"
    ]
  },
  {
    id: "alien-sighting-cedric-allingham-1954",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/cedric-allingham",
    name: "Cedric Allingham Martian Contact & Saucer - Lossiemouth, Scotland",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -3.2847,
      lat: 57.7174
    },
    date: 1954,
    displayDate: "02-18-1954",
    description: "[HISTORIC SCOTTISH CONTACTEE / SUSPECTED INTEL DISINFORMATION] In February 1954, author Cedric Allingham claimed to encounter a landed 50-foot saucer on the coastal sands near Lossiemouth, Scotland, photographing both the craft and its tall, humanoid pilot from Mars who communicated via telepathic hand gestures. Later revealed to have intricate ties to British astronomy and television personality Sir Patrick Moore, alternative researchers debate whether the Allingham affair was an elaborate satirical spoof or a MI6/MoD psychological inoculation test on the British populace.",
    source: "Flying Saucer from Mars (Allingham / Patrick Moore) / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc900a2b3-ee8d-4a53-964b-9cf4161d09b7_1939x984.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!O1SJ!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F493bc07b-c66a-4b17-98f4-1bb4d690f2fa_933x955.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!YuGd!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fc8f9c560-c232-494c-8d14-582a84858f69_1071x1663.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!0bUv!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fb18af4b5-9fd9-4362-a8c4-6ba019c2612d_1060x1615.png"
    ]
  },
  {
    id: "alien-sighting-nicholson-1957",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/nicholson-photos",
    name: "Ralph Nicholson UFO Fleet During Sputnik Observations - Paterson, New Jersey",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -74.1718,
      lat: 40.9168
    },
    date: 1957,
    displayDate: "10-17-1957",
    description: "[COLD WAR ORBITAL CONVERGENCE] In October 1957, as the world watched the skies following the Soviet launch of Sputnik 1, amateur astronomer Ralph Nicholson of Paterson, New Jersey, photographed multiple luminous, formation-flying disc craft maneuvering in orbit. Heavily scrutinized and ultimately confiscated by Air Force Project Blue Book investigators, the images confirmed that extraterrestrial monitors were intensely observing mankind's entry into the space age.",
    source: "Paterson Morning Call / Project Blue Book Case Files / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!3Si-!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F32b2af7b-dbde-4614-8ea4-a2e94895c3fa_1402x1402.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Ds_4!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F2808590c-c321-4f09-83e0-ec631b9db7b7_1225x1756.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!7VS5!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F62a7d61d-2f3a-4620-b4d1-633186a0d82a_718x145.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!3Si-!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F32b2af7b-dbde-4614-8ea4-a2e94895c3fa_1402x1402.png"
    ]
  },
  {
    id: "alien-sighting-eucla-1955",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/eucla",
    name: "Eucla Flying Saucer Pilot Photograph - Nullarbor Plain, Western Australia",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: 128.8833,
      lat: -31.6766
    },
    date: 1955,
    displayDate: "11-04-1955",
    description: "[DESERT OUTBACK OCCUPANT / PUSHBUTTON RADAR] Taken in the desolate Nullarbor Plain near the border town of Eucla, this historic Australian photograph captures what witnesses swore was the pilot of an extraterrestrial craft observing the remote transcontinental highway. Occurring directly within the flight path of British atomic bomb tests at Maralinga and the Woomera Rocket Range, researchers view the incident as part of a concentrated extraterrestrial reconnaissance of early nuclear weapons testing.",
    source: "The West Australian / Australian Flying Saucer Bureau / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!JzAj!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fcee6e36f-9b04-419c-99f6-09d003552093_1086x1768.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!JzAj!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fcee6e36f-9b04-419c-99f6-09d003552093_1086x1768.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Y-LI!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fe4b829f0-78b9-4a8c-a58a-5376f9b454d6_739x1066.png"
    ]
  },
  {
    id: "alien-sighting-sverdlovsk-1968",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/operation-sverdlovsk",
    name: "KGB Sverdlovsk UFO Crash & Autopsy - Berezovsky / Sverdlovsk, USSR",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: 60.6057,
      lat: 56.8389
    },
    date: 1968,
    displayDate: "11-27-1968 / 03-24-1969",
    description: "[SOVIET CRASH RETRIEVAL & MEDICAL AUTOPSY] Declassified KGB film reels from the Ural military district document the November 1968 recovery of an embedded saucer-shaped disc in snow near Berezovsky, followed by a classified March 1969 medical autopsy of a recovered humanoid torso and head at the Semashko Medical Institute in Moscow. Featuring Soviet military convoys, Red Army officers, and prominent state anatomists, the footage remains the most significant leaked record of USSR extraterrestrial technology exploitation.",
    source: "Declassified KGB Special Operations Files / Semashko Medical Institute / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5coV!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F454c1510-ddb7-46b8-8698-887ac6a3141b_3567x2345.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!eoGB!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fd3f34138-e95f-4009-b633-903293861759_2873x2101.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!cnOT!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fb3ac4141-e128-45c2-9195-d53095c4a707_3563x2346.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5coV!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F454c1510-ddb7-46b8-8698-887ac6a3141b_3567x2345.png"
    ]
  },
  {
    id: "alien-sighting-george-adamski-1952",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/george-adamski",
    name: "George Adamski Scout Ship & Orthon Contact - Palomar Gardens, California",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -116.8856,
      lat: 33.3444
    },
    date: 1952,
    displayDate: "11-20-1952",
    description: "[THE FOUNDING FATHER OF CONTACTEE LORE] On November 20, 1952, in the California desert near Desert Center, George Adamski and six witnesses observed a bell-shaped 'Venusian Scout Craft' land, from which emerged 'Orthon', a blond, Nordic humanoid who imparted warnings about nuclear proliferation and left plaster-cast footprints bearing esoteric symbols. Adamski's telescope photographs of bell craft with spherical underside landing gear and cigar-shaped motherships defined UFO culture, while FBI files reveal J. Edgar Hoover maintained deep surveillance on his international diplomatic tours.",
    source: "Flying Saucers Have Landed (Adamski & Leslie) / FBI Surveillance Records / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9ad5ed2e-f7f2-4987-a2c5-a1887d9e47aa_1644x1255.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!04lf!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fae75b2d9-306d-4347-b98b-ced160318a80_615x874.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!pDFn!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F8bcf5f4c-30e9-48b2-b0cb-a6c0dfef096a_652x610.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!dbvR!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F95b6c571-2b78-4b81-ab49-a54f484450dd_450x680.jpeg"
    ]
  },
  {
    id: "alien-sighting-mister-x-1950",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/mister-x",
    name: "Mister X Wiesbaden U.S. Dept of War Alien Photo - Wiesbaden, Germany",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: 8.2398,
      lat: 50.0782
    },
    date: 1950,
    displayDate: "04-01-1950",
    description: "[DISINFORMATION EXPERIMENT / MILITARY PSYOPS] Published in post-war occupied Germany under the headline 'The Flying Saucer Pilot', this iconic photograph shows a 3-foot humanoid in a pressurized diving suit being escorted across a military airfield by a U.S. Army intelligence officer and German police. Widely cited in 2026 declassified Department of War dossier leaks, researchers continue to debate whether the staged 'April Fools' explanation was a hasty cover story designed to neutralize public hysteria following a genuine recovery of an occupant from a downed disc.",
    source: "Wiesbadener Tagblatt / U.S. European Command Intelligence / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!-kYm!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ff69fb59f-49a0-41a2-a4a7-27ba5501b990_1203x1696.webp",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!UzTy!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fdbeae199-4e33-4aef-baf2-40caf6a85ddc_816x1144.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!XCh5!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F14e7a8b9-5d0b-4448-9239-50bb6e9e49f9_2131x1401.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!-kYm!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ff69fb59f-49a0-41a2-a4a7-27ba5501b990_1203x1696.webp"
    ]
  },
  {
    id: "alien-sighting-rama-brazil-1984",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/rama",
    name: "João Valério da Silva’s Rama Entity Photographs - Maringá, Paraná, Brazil",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -51.9333,
      lat: -23.4205
    },
    date: 1984,
    displayDate: "02-12-1984",
    description: "[BRAZILIAN INTERIOR CLOSE ENCOUNTER] Photographed in the agricultural plains of Maringá, Paraná, by João Valério da Silva, these remarkable images capture an extraterrestrial humanoid dubbed the 'Rama' entity standing motionless in broad daylight. Evaluated by Brazilian military officers and private ufological organizations, the photographs provide vivid physical detail of a thin-limbed, helmeted extraterrestrial scout monitoring terrestrial agrarian infrastructure.",
    source: "Diário do Norte do Paraná / Centro de Investigações Ufológicas / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5wCO!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fae6a0205-fcd6-467c-a752-aaace662e638_1471x969.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!prV_!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F6c5c0f7a-3e72-47ac-8c03-87665781b0fb_1821x2010.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!oiWZ!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fe59ea5fc-3951-4b45-96d3-19830402d665_1472x969.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!1su9!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ff11c9f49-89e4-4189-9644-49d10a45f2c4_1472x970.png"
    ]
  },
  {
    id: "alien-sighting-mars-man-1950",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/mars-man",
    name: "The Mars Man Alien Image - Frankfurt / Wiesbaden, Germany",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies"],
    type: "Point",
    coordinates: {
      lng: 8.6821,
      lat: 50.1109
    },
    date: 1950,
    displayDate: "03-28-1950",
    description: "[POST-WAR CRASH RETRIEVAL LEAK] Associated with early American intelligence operations in occupied Western Germany, the 'Mars Man' photograph displays an unearthly diminutive entity in metallic protective garment standing beside allied military personnel. Re-emerging in 2026 U.S. Department of War declassified archival releases, the image is viewed by disclosure advocates as photographic confirmation of covert recovery operations orchestrated by the Counter Intelligence Corps (CIC).",
    source: "U.S. Department of War Declassified Records / German Press Agency / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F985d2f00-9b93-41fd-9a6d-71a59fba3188_467x223.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Sbvg!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fb63333be-64e9-45c5-ad52-bd3bbbd4665b_2655x1026.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!ZYY6!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F154cf366-2a93-4cbf-85c8-085bad16decd_2657x826.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!BSoy!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fa9d1386a-5ad0-4cae-99d4-fecb36de6165_1402x1158.png"
    ]
  },
  {
    id: "alien-sighting-rocca-pia-1956",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/rocca-pia",
    name: "Rocca Pia & Amicizia W56 Alien Alliance - Rocca Pia, Abruzzo, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 13.9833,
      lat: 41.9333
    },
    date: 1956,
    displayDate: "1956–1976",
    description: "[THE ILLUSTRIOUS 'AMICIZIA' / W56 CONTACT] Spanning two decades across central Italy, the Friendship Case documented ongoing contact between Italian diplomatic and scientific elites and a benevolent extraterrestrial faction known as the 'W56'. Operating from colossal subterranean bases carved under the Adriatic coastline and Abruzzo mountains, the entities allowed Italian witnesses (including Bruno Sammaciccia and diplomat Stefano Breccia) to photograph their interiors, control consoles, and humanoid pilots standing up to 10 feet tall, locked in a silent proxy conflict against hostile 'CTR' entities.",
    source: "Stefano Breccia (Contattismi di Massa) / Bruno Sammaciccia Testimony / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6e11dab1-c839-450f-86e7-30179d19cbe3_1200x643.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!iEQ0!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fac69ec90-c863-4491-9f58-22decb6f1702_868x600.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!W_M1!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F94f7c887-aafb-410d-889c-1e2375954b34_1326x1176.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!LgsU!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F7e026049-f946-497d-9b6b-1daacb141683_1210x1279.png"
    ]
  },
  {
    id: "alien-sighting-brother-bocco-1954",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/lee-crandall",
    name: "Lee Crandall & Brother Bocco the Venusian - Los Angeles, California",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -118.2437,
      lat: 34.0522
    },
    date: 1954,
    displayDate: "06-18-1954",
    description: "[1950s HOLLYWOOD CONTACTEE / VENUSIAN MESSENGER] In the summer of 1954 in Los Angeles, electronics technician Lee Crandall photographed and interacted with 'Brother Bocco', a purported representative of the Venusian spiritual hierarchy. Transmitting messages of global disarmament, anti-gravitic engineering, and etheric science, Crandall's photographic dossier circulated heavily throughout Southern California occult societies and the Giant Rock Space Conventions.",
    source: "Understanding Magazine / Borderland Sciences Research / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!n9Hm!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F16022fce-d97f-4636-a3b1-e4be1b23377c_525x512.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!jzen!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F4d35a6bd-818f-4a75-98f7-2a5fbc41700a_615x1093.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!n9Hm!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F16022fce-d97f-4636-a3b1-e4be1b23377c_525x512.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!j1te!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F9ca5a740-2188-4d67-8b6c-d407543d7dd8_152x314.jpeg"
    ]
  },
  {
    id: "alien-sighting-admiral-byrd-1929",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/admiral-byrd",
    name: "Admiral Byrd Antarctic Flying Disc Photo - Little America, Antarctica",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -163.8333,
      lat: -78.5
    },
    date: 1929,
    displayDate: "12-1929",
    description: "[EARLY POLAR ANOMALY / OPERATION HIGHJUMP PRECURSOR] Discovered by researcher Joe Fex in declassified photographic negative archives of Admiral Richard E. Byrd's 1928–1930 Antarctic expedition at Little America, this glass plate image captures a distinct aerodynamic disc craft hovering silently over the frozen Ross Ice Shelf. Decades before Operation Highjump and the modern saucer era, this photograph provides proof that non-human craft have maintained permanent surveillance over polar anomalies and subterranean inner earth apertures.",
    source: "Joe Fex Discovery / Byrd Antarctic Expedition Archives / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!ORKR!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F2d8ff8b6-394c-4975-aa7c-a2fa46215902_1772x1199.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!uJDJ!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F5f49ac41-f612-49f7-8e58-c4b54dc17b68_368x540.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!SEOM!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F526dda01-f57f-4686-850e-c7b184a984c8_932x1295.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!FK8j!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F35cd31c4-da5e-4c59-8268-76f352636e4b_1893x1444.png"
    ]
  },
  {
    id: "alien-sighting-chris-bledsoe-2007",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/chris-bledsoe",
    name: "Chris Bledsoe Encounters: The Lady & Luminous Orbs - Fayetteville, North Carolina",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -78.8784,
      lat: 35.0527
    },
    date: 2007,
    displayDate: "01-08-2007",
    description: "[MODERN INTELLIGENCE-VETTED INTERDIMENSIONAL CONTACT] On January 8, 2007, beside the Cape Fear River, contractor Chris Bledsoe experienced missing time and close-range encounters with glowing non-human entities. Bledsoe subsequently became a nexus for spontaneous luminous plasma orbs, multi-dimensional entities, and apparitions of 'The Lady' (a divine celestial feminine presence). Thoroughly investigated and validated by high-ranking CIA officers (Jim Semivan), NASA scientists, and intelligence interrogators, the Bledsoe case represents the premier modern convergence of military intelligence, phenomenology, and spiritual reality.",
    source: "UFO of God (Chris Bledsoe) / NASA & CIA Interrogations / MUFON Case #8043 / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F066c664a-ddd4-492a-94db-6cb13c80e5ee_1672x941.png",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!vGRD!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F26b479e3-d4b8-476a-b963-2895c6699073_600x900.jpeg",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!Pv0t!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F15957680-6c15-4167-aeb2-678579b4f427_1152x2048.webp",
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!x7vY!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F256434cd-5fe7-4ea8-859d-fb8e080a6908_1110x1696.png"
    ]
  },
  {
    id: "alien-sighting-el-condesito-1974",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/el-condesito",
    name: "Julio Marvizón El Condesito Humanoid & Disc - Huelva, Andalusia, Spain",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -6.5975,
      lat: 37.3083
    },
    date: 1974,
    displayDate: "11-28-1974",
    description: "[IBERIAN ENTITY PHOTOGRAPH / AIR FORCE INVESTIGATION] Captured near Rociana del Condado in Huelva, Spain, by renowned Spanish meteorologist and investigator Julio Marvizón, this photograph reveals an illuminated saucer craft and an enigmatic humanoid occupant standing among Andalusian olive groves. The case triggered a classified investigation by the Spanish Air Force (Ejército del Aire), with declassified radar tracking confirming anomalous supersonic targets over the Gulf of Cádiz.",
    source: "Julio Marvizón Photographic Archive / Spanish Air Force Declassified Files / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F13b12836-4a9b-4a21-ad14-0037ce8d9f20_1672x941.png"
    ]
  },
  {
    id: "alien-sighting-gina-jones-1989",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/gina-jones",
    name: "Gina Jones Check-Mark Craft & Window Humanoid - Greenville, South Carolina",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -82.394,
      lat: 34.8526
    },
    date: 1989,
    displayDate: "10-31-1989",
    description: "[HALLOWEEN FORMATION & COCKPIT OCCUPANT] On Halloween night 1989 in Greenville, South Carolina, Gina Jones captured dramatic VHS camcorder footage of a luminous check-mark / boomerang UFO formation. Upon stabilizing and zooming into the main craft's illuminated portal window, researchers observed the distinct head and shoulders of an alien humanoid observing the terrain below. The recording was extensively analyzed by optical physicists and featured in regional news broadcasts.",
    source: "Gina Jones Video Archive / MUFON South Carolina / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!7Fla!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F92fa0a6f-3943-432d-8cc9-85d8ef9469c9_2880x2158.png"
    ]
  },
  {
    id: "alien-sighting-the-guardian-1989",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/the-guardian",
    name: "The Guardian Carp Landing & Alien Photos - Carp, Ontario, Canada",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -76.0333,
      lat: 45.35
    },
    date: 1989,
    displayDate: "11-04-1989",
    description: "[CANADIAN SHADOW GOVERNMENT LEAK] In November 1989, an anonymous whistleblower known only as 'The Guardian' mailed VHS tapes, photocopied classified Canadian Department of National Defence documents, and photographs to UFO investigators. The footage shows a glowing disc landing in a farm field near Carp, Ontario, followed by close-up photographs of a gray-skinned extraterrestrial entity with large black eyes peering through the darkness. The incident is believed to be linked to secret subterranean facilities in the Ottawa Valley.",
    source: "Canadian Department of National Defence / CUFORN Archive / Graham Lightfoot / Alien Archivist",
    images: [
          "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F94163ef6-467b-43cd-906b-b7b0b24d956b_2728x1534.png"
    ]
  },
  {
    id: "alien-sighting-pavia-entity-1986",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/pavia-entity",
    name: "The Pavia Entity Alien Photographs - Pavia, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 9.1582,
      lat: 45.1847
    },
    date: 1986,
    displayDate: "Summer 1986",
    description: "In the summer of 1986, an unidentified University of Pavia professor captured five color photographs of an extraterrestrial entity while conducting scientific experiments on the visual perception of dogs. The anomalous figure, exhibiting distinct non-human biological features, was subsequently published in Italian ufological journals in 1988.",
    source: "University of Pavia / Italian Ufology Archive / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffe9b5cd8-0d6b-4507-882b-e3518dbb6849_1837x1251.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!wHRa!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F30233f4f-2b5a-4cf0-b7bb-8864212febc5_1275x1754.jpeg"
    ]
  },
  {
    id: "alien-sighting-dante-franch-1986",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/dante-franch",
    name: "Dante Franch Alien & Occupant Photographs - Argentina",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -64.1888,
      lat: -31.4201
    },
    date: 1986,
    displayDate: "1986–1995",
    description: "Argentine contactee and FUPEC researcher Dante Alberto Franch captured a remarkable series of photographs from 1986 to 1997 documenting both unconventional crafts and extraterrestrial occupants. Among the entities documented were the 'Teddy Bear' entity, the macrocephalic humanoid, and luminous highly evolved beings during contact events.",
    source: "FUPEC (Fundación Planeta Encantado) / Dante Franch Archive / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1a240ce4-f7fd-4ff5-b938-d2ab0ec61260_1182x706.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!0s3a!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fda2fe7e7-b3b5-4ece-9d05-b182de5495f8_1313x1887.png"
    ]
  },
  {
    id: "alien-sighting-commander-1950",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/commander",
    name: "The Martian Commander & Flying Saucer Landing - Bruges, Belgium",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: 3.2267,
      lat: 51.2089
    },
    date: 1950,
    displayDate: "03-31-1950",
    description: "On March 31, 1950, the Bruges newspaper Burgerwelzijn published a sensational front-page report accompanied by a photograph claiming a 45-meter Martian flying disc had landed on the historic Burg square with 26 extraterrestrials aboard. The photograph captured the entity referred to as 'de bevelhebber' (the commander), sparking international intrigue as one of early ufology's most infamous April Fools hoaxes.",
    source: "Burgerwelzijn Newspaper Archive (Bruges) / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5Hhn!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F23ed2f51-7447-4865-9d82-3cf4e92cec17_1228x913.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!5Hhn!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F23ed2f51-7447-4865-9d82-3cf4e92cec17_1228x913.png"
    ]
  },
  {
    id: "alien-sighting-genrikh-silanov-1984",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/genrikh-silanov",
    name: "Genrikh Silanov Voronezh UAP & Entity Sensograms - Voronezh, Russia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 39.1843,
      lat: 51.672
    },
    date: 1984,
    displayDate: "1984–2008",
    description: "Geophysicist Genrikh Silanov conducted extensive photographic expeditions in the Voronezh region over more than two decades, developing specialized ultraviolet and quartz-lens cameras to capture 'Memory of Space' phenomena. His archives documented translucent humanoid figures, UAPs, and anomalous plasma structures invisible to normal human sight.",
    source: "Voronezh Geophysical Section / Genrikh Silanov Archive / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0f3a6f83-2d59-4bd0-9b5c-8e25ac4ac87c_1208x600.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!VJDI!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F5cecd290-d5ec-47ed-a982-d6ce7f699aee_300x200.jpeg"
    ]
  },
  {
    id: "alien-sighting-altamira-2005",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/altamira",
    name: "The Altamira Thermoelectric Plant Humanoid - Altamira, Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -97.9378,
      lat: 22.3925
    },
    date: 2005,
    displayDate: "09-25-2005",
    description: "On September 25, 2005, security watchmen at an electrical power generating plant in Altamira recorded a bizarre, slender humanoid entity maneuvering through the high-voltage turbine sector on surveillance cameras. The startling still frames made front-page headlines across Mexico with the declaration '¡Extraterrestres Invaden Altamira!'.",
    source: "Hoy Extramex / CFE Altamira Security Video / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F21421909-8f1f-45c5-8061-706b18ab6a76_1042x736.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!xa3o!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F5d071334-ff14-4021-ac74-22a6bf7c746d_960x720.png"
    ]
  },
  {
    id: "alien-sighting-bell-jars-and-gargoyles-1973",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/bell-jars-and-gargoyles",
    name: "Orval Wyman Clearwater River Bell-Jar & Gargoyles - Idaho",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -116.32,
      lat: 46.495
    },
    date: 1973,
    displayDate: "09-1973",
    description: "In September 1973, while photographing the scenic Clearwater River in Idaho, Orval Wyman and his wife captured what later optical analysis revealed as an extraordinary anomaly: a translucent bluish bell-jar craft, an energy cell, and grotesque gargoyle-like occupant forms suspended above the tree line.",
    source: "Canadian UFO Report / Orval Wyman / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe09449c1-5c7f-4d16-aa6e-a995826cf520_708x546.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!pf0N!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F8948cfa8-38d1-4b60-9c4d-cbd8292b776b_2068x1672.png"
    ]
  },
  {
    id: "alien-sighting-hoia-baciu-1968",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/hoia-baciu",
    name: "Hoia-Baciu Forest Humanoids & Disc Craft - Cluj-Napoca, Romania",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 23.5186,
      lat: 46.7733
    },
    date: 1968,
    displayDate: "1960–1994",
    description: "Biologist Alexandru Sift and military technician Emil Barnea documented world-renowned anomalous aerial discs and humanoid apparitions within the notorious Hoia-Baciu Forest near Cluj-Napoca. Known as the 'Bermuda Triangle of Transylvania', the region exhibits spatial distortions, vegetation anomalies, and frequent photographic manifestations of shadow and luminous beings.",
    source: "Alexandru Sift Archive / Emil Barnea / Romanian Society of Parapsychology / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F458b1b28-4485-43d3-864f-ae8b4502f2dd_1500x1000.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!o7mL!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F8cabfcfd-1407-488c-8426-b3b60bb721bd_768x1024.webp"
    ]
  },
  {
    id: "alien-sighting-semi-transparent-woman-1995",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/semi-transparent-woman",
    name: "The Semi-Transparent Woman Restaurant Apparition - Hong Kong",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Ghosts & Hauntings"],
    type: "Point",
    coordinates: {
      lng: 114.1694,
      lat: 22.3193
    },
    date: 1995,
    displayDate: "1995",
    description: "In 1995, a snapshot taken of a couple dining in a Hong Kong restaurant captured a semi-transparent, luminous female figure standing directly behind them. Analysis revealed no physical reflection or double exposure, appearing as an interdimensional or astral being materializing momentarily across the electromagnetic spectrum.",
    source: "Hong Kong Anomalous Photography Archive / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!lJKb!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fb0f12fd2-57b0-42eb-ba93-d2db91e50227_2843x2130.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!lJKb!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fb0f12fd2-57b0-42eb-ba93-d2db91e50227_2843x2130.png"
    ]
  },
  {
    id: "alien-sighting-shakti-1979",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/shakti",
    name: "Shōichi Yanaka & Shakti of Constellation Lyra - Tokyo, Japan",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 139.6503,
      lat: 35.6762
    },
    date: 1979,
    displayDate: "1979–2007",
    description: "Japanese contactee Shōichi Yanaka (Swami Deva Saka) reported telepathic contact with an extraterrestrial female emissary named Shakti Rirael from the Lyra star system. In 1991, an unexplainable Polaroid photograph showing her distinct facial structure was discovered on a bulletin board in a Roppongi disco, which Yanaka later authenticated.",
    source: "Shōichi Yanaka Archive / Ken Morita / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F13dfb711-1f43-4186-ac43-76ec05293105_319x228.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!t3iT!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ffeb78f54-430f-4d2a-98e7-67ed2e84b614_144x176.jpeg"
    ]
  },
  {
    id: "alien-sighting-absu-imaily-swandy-1973",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/absu-imaily-swandy",
    name: "Absu Imaily Swandy (Sidereal Intercontacts Centre) - Turin, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 7.6869,
      lat: 45.0703
    },
    date: 1973,
    displayDate: "1973",
    description: "In 1973, the secretive Sidereal Intercontacts Centre (SIC) in Turin circulated communiqués and photographs concerning Absu Imaily Swandy, an alleged 256-year-old extraterrestrial traveler. The organization detailed contacts with galactic emissaries visiting Italy, accompanied by remarkable portrait photographs of the visitor.",
    source: "Sidereal Intercontacts Centre (SIC Turin) / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!ZmwA!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fef5068de-caa5-451c-a943-73f380041fde_385x328.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!YDUn!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F04470548-c358-48ee-b3fd-7b31afbd07d0_1059x1324.png"
    ]
  },
  {
    id: "alien-sighting-h-mansfield-robinson-1926",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/h-mansfield-robinson",
    name: "H. Mansfield Robinson & Miss Mars 'Oomaruru' Communications - London, UK",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -0.1278,
      lat: 51.5074
    },
    date: 1926,
    displayDate: "1926–1929",
    description: "Prominent London lawyer Dr. H. Mansfield Robinson made worldwide headlines between 1926 and 1929 using high-powered British Post Office radio stations and telepathic 'psychomotormeters' to transmit and receive long-distance communications with an alleged Martian civilization, specifically exchanging messages with Martian woman 'Oomaruru'.",
    source: "British Post Office Radio Logs / Dr. H. Mansfield Robinson / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!LDn-!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ff10c79cb-a522-4ba6-9132-33eb7a369565_3541x2533.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!LDn-!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ff10c79cb-a522-4ba6-9132-33eb7a369565_3541x2533.jpeg"
    ]
  },
  {
    id: "alien-sighting-a-grand-astronomical-picture-1895",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/a-grand-astronomical-picture",
    name: "J. H. Evans & Richard Boursnell Celestial Spirit Photo - London, UK",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -0.1278,
      lat: 51.5074
    },
    date: 1895,
    displayDate: "1895–1896",
    description: "Produced in 1895–1896 by medium J. H. Evans ('Mr. Starling') and pioneering spirit photographer Richard Boursnell, 'A Grand Astronomical Picture from the Spirit-World' is recognized as the earliest known photographic composition linking disembodied entities directly to deep-sky celestial bodies, Cassiopeia, Perseus, and the demon star Algol.",
    source: "British Spiritualist Alliance / Richard Boursnell / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2d9a585f-67d5-4817-b7bf-c4d8bd897b3a_1150x718.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!My1B!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F52b92cce-1a6b-4c35-8cf6-a6077d9eef59_2289x3390.jpeg"
    ]
  },
  {
    id: "alien-sighting-daughter-of-venus-1958",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/daughter-of-venus",
    name: "Dimitrios Symeonidis 'Daughter of Venus' & Bellosean Sphere - Athens, Greece",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 23.7275,
      lat: 37.9838
    },
    date: 1958,
    displayDate: "1958",
    description: "In 1958, the Hellenic Society of Metapsychic Research filmed seance experiments utilizing the 'Bellosean Sphere' invented by Alexandros Bellos. The surviving motion picture frames and still photos show the sudden physical materialization of an entity named the 'Daughter of Venus' along with Yogi Yakhve beside medium Dimitrios Symeonidis.",
    source: "Hellenic Society of Metapsychic Research (SSMR) / Alexandros Bellos / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4727424a-03de-45e6-9d94-337e2a83e337_1498x1101.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!B0Y4!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F69b26b89-f316-4f8c-992c-3d27a459a9f8_369x336.jpeg"
    ]
  },
  {
    id: "alien-sighting-leonid-pritsker-1991",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/leonid-pritsker",
    name: "Leonid Pritsker Ostankino Pascagoula Humanoid - Moscow & Almaty",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 37.6189,
      lat: 55.8239
    },
    date: 1991,
    displayDate: "1991–1992",
    description: "Soviet geophysicist Leonid Pritsker obtained startling 'sensograph' photographs at the Ostankino television center in Moscow in 1991, revealing a wrinkled-skin humanoid with claw-like appendages bearing an uncanny resemblance to the 1973 Pascagoula abductors, followed by phantom facial manifestations in Alma-Ata.",
    source: "Leonid Pritsker Sensograph Archive / Soviet Geophysical Society / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!-VHG!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F59118eb6-99ad-4465-ae19-db208aa2c8d7_1373x894.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!fTJB!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fdb0da604-6cba-4f0e-99ef-b124754cfed6_1770x1815.png"
    ]
  },
  {
    id: "alien-sighting-carroll-watts-1967",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/carroll-watts",
    name: "Carroll Watts UFO & Martian Pilot Encounter - Loco, Texas",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -100.1287,
      lat: 34.9392
    },
    date: 1967,
    displayDate: "06-1967",
    description: "In June 1967, Texas farmer Carroll Wayne Watts reported encountering an oval craft in Childress County and photographing both the UFO and a suited entity claiming to be an expedition pilot from Mars. Despite subsequent polygraph disputes and claims of a hoax, Project Blue Book consultant Dr. J. Allen Hynek noted that the physical photographic evidence remained unexplained.",
    source: "J. Allen Hynek Center for UFO Studies (CUFOS) / Project Blue Book / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd877c00f-234d-4f61-a1af-5725cded77e4_1200x630.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!snn7!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F8f6f565d-e550-45f5-86fd-00049eeb495f_1078x1473.png"
    ]
  },
  {
    id: "alien-sighting-horev-klub-diary-1939",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/horev-klub-diary",
    name: "Horev-Klub Hermetic Diary Entity Photos - Czechoslovakia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 14.4378,
      lat: 50.0755
    },
    date: 1939,
    displayDate: "1939–1940",
    description: "Preserved in the Documentation Centre of Czech Hermeticism, the classified 1939–1940 diary of the esoteric Horev-Klub contains extraordinary photographic plates showing manifested nature elementals, gnomes, and planetary astral entities captured during ceremonial invocations on the eve of World War II.",
    source: "Dokumentační centrum českého hermetismu (DCČH) / Petr Kalač / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F513e02a9-0448-4086-b9c9-583c3a18302d_1630x1054.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!dXu0!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F6ca94e04-3792-4aba-b58b-6c4debca4596_841x643.png"
    ]
  },
  {
    id: "alien-sighting-venusian-woman-1960",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/venusian-woman",
    name: "The Venusian Woman in the Crowd (Wiesbaden Congress) - Germany",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 8.2417,
      lat: 50.082
    },
    date: 1960,
    displayDate: "10-1960",
    description: "In October 1960, photojournalists covering the International UFO Congress in Wiesbaden for the German periodical Bunte Münchner Illustrierte photographed an unidentified, strikingly elegant blond woman seated among attendees, officially captioning the photo as an enigmatic individual who claimed to have arrived directly from Venus.",
    source: "Bunte Münchner Illustrierte (Nov 12, 1960) / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa24b6f60-49a3-4c8b-978d-f1baf8de947d_1039x604.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!g0RN!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Ff56c1bd6-d6c0-46d4-bde3-67e065984e00_1222x399.png"
    ]
  },
  {
    id: "alien-sighting-indrid-cold-1969",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/indrid-cold",
    name: "Allen Greenfield Photograph of Indrid Cold - Charleston, West Virginia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -81.6326,
      lat: 38.3498
    },
    date: 1969,
    displayDate: "06-1969",
    description: "At a June 1969 UFO convention in Charleston, West Virginia, ufologist and author Allen Greenfield photographed an unsettling, stiff-moving attendee with a putty-like complexion and unnatural fixed grin. The subject was later linked by researchers to 'Indrid Cold' and the Men in Black phenomena documented across the Ohio River Valley following the Mothman wave.",
    source: "Allen H. Greenfield Archive / NICAP / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!B_RP!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F7011b365-1918-414a-9a14-760e88d245fb_1536x1066.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!GVmi!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F3c04966a-4e5c-48ec-a482-30db4b2d9038_766x1140.jpeg"
    ]
  },
  {
    id: "alien-sighting-elizabeth-klarer-1954",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/elizabeth-klarer",
    name: "Elizabeth Klarer & Akon of Meton Encounters - South Africa",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 29.9983,
      lat: -29.2133
    },
    date: 1954,
    displayDate: "1954–1983",
    description: "Renowned South African contactee Elizabeth Klarer documented a multi-decade relationship with Akon, an astrophysicist from the planet Meton in the Proxima Centauri star system. Klarer captured multiple clear photographs of Akon's silver reconnaissance ship landing in the Drakensberg mountains, as well as portraits of the extraterrestrial pilot.",
    source: "Elizabeth Klarer Archive / Beyond the Light Barrier / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!l-0t!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fc30fb081-474e-4a36-897f-e39dcc4c1942_1080x1350.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!tiZe!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fc91c4435-b7e3-4960-85dd-56dee0b4660a_702x1174.png"
    ]
  },
  {
    id: "alien-sighting-anna-m-stewart-1883",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/anna-m-stewart",
    name: "Anna M. Stewart 'Group of Planetary Spirits' - Terre Haute, Indiana",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -87.4139,
      lat: 39.4667
    },
    date: 1883,
    displayDate: "1883",
    description: "In 1883, the spiritualist journal Gallery of Spirit Art published an engraving created from full-form materialization séances held by medium Anna M. Stewart at Pence Hall in Terre Haute, Indiana. The plate, titled 'Group of Planetary Spirits', depicts distinct extraterrestrial beings claimed to inhabit other planetary spheres in our solar system.",
    source: "Gallery of Spirit Art (1883) / Pence Hall Séance Records / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!88Pq!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F0e3c1ccf-1688-4ba2-8ddb-8aee8ae617f8_1416x842.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!y6j9!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F10f15e4f-2350-4fea-8669-fd961a7b4ada_632x810.jpeg"
    ]
  },
  {
    id: "alien-sighting-marfa-yegorovna-2009",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/marfa-yegorovna",
    name: "Marfa Yegorovna Refrigerator Alien Specimen - Petrozavodsk, Russia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 34.3469,
      lat: 61.7849
    },
    date: 2009,
    displayDate: "2009–2011",
    description: "In November 2011, Russian news media publicized photographs taken by Marfa Yegorovna of Petrozavodsk, Karelia, who claimed to have recovered a small bi-pedal humanoid entity from a crashed metallic craft near her dacha in 2009. She allegedly stored the frozen biological specimen in her refrigerator for two years before it was confiscated by unidentified officials.",
    source: "Karelian Academy of Sciences / Russian Media Reports / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!_zE4!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F776101b9-722f-4365-9467-5a9b69c8cb4d_620x479.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!_zE4!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F776101b9-722f-4365-9467-5a9b69c8cb4d_620x479.jpeg"
    ]
  },
  {
    id: "alien-sighting-giovanna-podda-1999",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/giovanna-podda",
    name: "Giovanna Podda Farm Grey Humanoids - Sardinia, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 9,
      lat: 39.75
    },
    date: 1999,
    displayDate: "1999",
    description: "Italian lifelong contactee Giovanna Podda captured several photographs at her family farm in Sardinia in 1999 showing classic Grey extraterrestrial entities with almond eyes and slender torsos peering from behind trees and stone walls. Podda underwent extensive clinical examinations detailing missing time and biological anomalies.",
    source: "Mediaset / Mistero / Giovanna Podda Case File / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0808385d-a198-4ae2-b933-04095796a6a3_1738x1111.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!wlyI!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F7a2aa439-39dc-4ead-99dd-156e3edd581a_328x333.jpeg"
    ]
  },
  {
    id: "alien-sighting-little-green-man-2000",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/little-green-man",
    name: "The Quebec 'Little Green Man' Photograph - Quebec, Canada",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -71.208,
      lat: 46.8139
    },
    date: 2000,
    displayDate: "c. 2000",
    description: "An anonymous partygoer in Quebec snapped an indoor gathering with a 35mm camera, noticing nothing unusual until the photo was developed. Positioned in the upper corner of the room was a small, vibrant green humanoid with large dark eyes peering intently toward the room, later investigated by humanoid cataloger Albert S. Rosales.",
    source: "Albert S. Rosales Humanoid Encounters / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb1f6330d-26c4-4733-ace3-a2a1a357d73a_552x363.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!_dMW!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fa908a0e8-3895-4b37-89b0-cb17ad5ac6ed_331x283.jpeg"
    ]
  },
  {
    id: "alien-sighting-2026-4chan-alien-2026",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/2026-4chan-alien",
    name: "The 2026 4chan Autopsy & Crash Retrieval Leak - USA",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: {
      lng: -77.0563,
      lat: 38.8719
    },
    date: 2026,
    displayDate: "09-30-2026",
    description: "On September 30, 2026, an anonymous whistleblower posted a photographic file to 4chan's /x/ board titled 'New Alien Autopsy Photo Leak', asserting it was exfiltrated from a secure government drive. The high-contrast image shows a Non-Human Intelligence (NHI) specimen consistent with historical UAP crash retrieval dossiers discussed in congressional testimony.",
    source: "4chan /x/ Paranormal Leak / Classified Archive / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F35b44b19-277c-475b-ac3e-0ebd1606ea51_1894x960.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!VC5W!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252Fee2d131c-2256-471a-97d1-2010aa3c01a2_1295x941.png"
    ]
  },
  {
    id: "alien-sighting-jose-clares-1978",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/jose-clares",
    name: "José Clarés Astral Being Photograph - Spain",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 2,
      lat: 39.85
    },
    date: 1978,
    displayDate: "1978",
    description: "In 1978, Spanish artist José María Clarés Jerez, associated with pioneer ufologist Antonio Ribera, photographed the deck of a ferry traversing the Mediterranean from Barcelona to Ibiza. The resulting emulsion revealed a translucent, tall human-like astral figure standing on deck where no passenger had been present.",
    source: "Antonio Ribera Archive / José María Clarés Jerez / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe44b0dc6-d303-44ae-a8d6-3182e40f00e3_994x894.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!V5De!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F8a0556ad-5984-46d6-a500-b9b3a03e6885_511x652.png"
    ]
  },
  {
    id: "alien-sighting-yoshio-asano-1973",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/yoshio-asano",
    name: "Yoshio Asano Mantis-Man Photograph - Gunma Prefecture, Japan",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: 139.0604,
      lat: 36.3907
    },
    date: 1973,
    displayDate: "09-09-1973",
    description: "On September 9, 1973, in Gunma Prefecture, Yoshio Asano was photographed outdoors by his father. Upon film development, an ominous insectoid 'Mantis-Man' figure with prominent ocular structures was visible looming immediately behind Asano, becoming a classic Japanese humanoid case.",
    source: "Japanese Ufological Archive / Yoshio Asano / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!NWH7!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F71ee439d-6564-4e46-8c82-90ab4af7e09e_640x502.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!NWH7!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F71ee439d-6564-4e46-8c82-90ab4af7e09e_640x502.jpeg"
    ]
  },
  {
    id: "alien-sighting-valiant-thor-1958",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/valiant-thor",
    name: "Valiant Thor & Venusian Visitors - High Bridge, New Jersey",
    category: "Alien Sightings",
    type: "Point",
    coordinates: {
      lng: -74.8968,
      lat: 40.6698
    },
    date: 1958,
    displayDate: "07-13-1958",
    description: "On July 13, 1958, ufologist August C. Roberts photographed three alleged Venusian visitors—identified as Jill, Don, and Valiant Thor—at Howard Menger's gathering in High Bridge, NJ. Commander Valiant Thor was famously chronicled by Dr. Frank E. Stranges in 'Stranger at the Pentagon' as an extraterrestrial liaison who met with President Eisenhower.",
    source: "August C. Roberts Archive / Stranger at the Pentagon / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!11AT!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F604b15a2-b9a9-40b6-b431-24c8f5431a39_900x900.jpeg",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!lKZ6!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F5c19c94f-8cf2-4061-8718-04b357e51f7b_1078x919.png"
    ]
  },
  {
    id: "alien-sighting-greys-cattle-video-2026",
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/greys-cattle-video",
    name: "Grey Aliens Inspecting Cattle Video Leak - USA",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Cattle Mutilations"],
    type: "Point",
    coordinates: {
      lng: -98.5795,
      lat: 39.8283
    },
    date: 2026,
    displayDate: "10-18-2026",
    description: "Leaked to online forums on October 18, 2026, viral low-light footage depicts multiple slender Grey extraterrestrial humanoids maneuvering inside a rural cattle pasture. While two perimeter sentinels stand guard, another entity deploys a handheld luminous device over a stunned, immobilized cow, demonstrating direct links between Grey beings and cattle mutilation phenomena.",
    source: "Reddit Leak Archive / Farmer Night Cam / Alien Archivist",
    images: [
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!6BBd!%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F36004441-6012-41ff-8163-59603ef2fe7e_1867x2112.png",
      "https://images.weserv.nl/?url=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2F%24s_!wLEj!%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_lossy%2Fhttps%253A%252F%252Fsubstack-post-media.s3.amazonaws.com%252Fpublic%252Fimages%252F29f55e26-28b3-4f64-8754-7e0d4486b10b_440x504.gif"
    ]
  },
  {
    id: "alien-sighting-howard-menger-1956",
    name: "Howard Menger's Venusian Contacts - High Bridge, New Jersey (1956)",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -74.9, lat: 40.67 },
    date: 1956,
    displayDate: "1956-1959",
    description: "[CONTACTEE ERA] Sign-painter Howard Menger claimed that from childhood he had met beautiful 'Space People' from Venus in the woods of New Jersey, that in 1956 he photographed and filmed their craft and crew, and that they flew him to the Moon, where he photographed a lunar base. He said they told him to build a free-energy motor. Menger later half-recanted, then recanted the recantation. The photographs survive, and the contactee gospel of benevolent, human-looking visitors is the mirror image of the biblical warning about angels of light.",
    source: "Howard Menger, 'From Outer Space to You' (1959) / Alien Archive X Collection",
    images: ["https://pbs.twimg.com/media/HRm8JXoWIAAa8bS.jpg", "https://pbs.twimg.com/media/HRm8LhcbwAA_S3S.jpg", "https://pbs.twimg.com/media/HRm8NcPWcAAfSxZ.jpg", "https://pbs.twimg.com/media/HRm8PYPboAAtX48.png"]
  },
  {
    id: "alien-sighting-jonathan-reed-1996",
    name: "Dr. Jonathan Reed 'Alien in the Freezer' - Cascade Mountains, Washington (1996)",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -121.9, lat: 47.6 },
    date: 1996,
    displayDate: "10-15-1996",
    description: "[CONTESTED CASE] In October 1996 a Seattle psychologist calling himself Dr. Jonathan Reed said a small grey being killed his dog on a mountain trail, that he struck it with a branch, carried it home and kept it in his freezer, filming it for days while a black craft sat in the woods. The videotape, the 'obelisk' artefact and Reed's credentials have all been attacked as fabrications. Stabilised copies of the footage keep circulating because, fake or not, it is the only 'body in a freezer' tape anyone ever shot.",
    source: "Jonathan Reed Video Testimony / Art Bell Coast to Coast Broadcasts / Stabilised Footage (JeninedUFO)",
    images: ["https://x.com/i/status/2098980231000539569", "https://pbs.twimg.com/amplify_video_thumb/2098971539710582784/img/q7kfmto3GFEjvMnT.jpg"]
  },
  {
    id: "alien-sighting-4chan-luke-afb-2017",
    name: "'24489' 4chan Alien Photographs - Near Luke AFB, Arizona (2017)",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -112.5, lat: 33.6 },
    date: 2017,
    displayDate: "02-22-2017",
    description: "[UNVERIFIED PHOTOS] Just after midnight on 22 February 2017 an anonymous 4chan user posted photographs captioned '24489 - taken approximately 24 miles northwest of Luke Air Force Base,' showing a thin grey figure in desert scrub. The thread vanished; the images did not. Anonymous imageboard leaks are the modern equivalent of the unsigned pamphlet: impossible to source, impossible to ignore, and occasionally true.",
    source: "4chan /pol/ Thread Archive (2017) / anonymoushadoww compilation",
    images: ["https://pbs.twimg.com/media/HNuMlCUbIAAikNy.jpg", "https://pbs.twimg.com/media/HNuMlCcaoAA2bZe.jpg"]
  },
  {
    id: "alien-sighting-robert-saldivar-1997",
    name: "Robert Saldivar's Alien Photographs - Acapulco, Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -99.8237, lat: 16.8531 },
    date: 1997,
    displayDate: "1997",
    description: "[UNVERIFIED PHOTOS] At a 1997 UFO gathering in Acapulco a man named Robert Saldivar turned up with prints he said showed the same extraterrestrial photographed in three different Mexican locations on a single day, and tried to sell them. Damián Minaya of the Mexican group GIFOE watched him do it. Two of the images survive: a pale, big-eyed figure standing in scrub. The commercial motive is the tell, as it usually is; but Mexico's 1990s contact wave, from the 1991 eclipse videos onward, produced enough genuine bafflement that a hustler could make a living on the margins of it.",
    source: "Alien Archivist - Robert Saldivar's Alien Photographs (https://alienarchivist.substack.com/p/robert-saldivar) / UFO Casebook",
    images: ["https://substackcdn.com/image/fetch/$s_!7Eet!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1282f374-b494-40f2-b871-1819fdd52d9d_640x437.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/1282f374-b494-40f2-b871-1819fdd52d9d_640x437.jpeg"]
  },
  {
    id: "alien-sighting-quebec-ebe-1992",
    name: "The Quebec E.B.E. Photographs - L'Annonciation, Quebec",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -74.8667, lat: 46.4167 },
    date: 1992,
    displayDate: "Winter 1992",
    description: "[UNVERIFIED PHOTOS] In the winter of 1992 a snowmobiler in the Red River country near L'Annonciation, Quebec, is said to have found a small lifeless body in the snow, fetched a 35mm camera, and with friends lifted it on a rope and branch without touching it. They left it overnight; in the morning it was gone. The prints passed hand to hand until a Montreal man filmed them one by one with a camcorder before they left the apartment, and the tape surfaced on YouTube in 2008. The stills show a grey-brown head, shoulders, hand and abdomen in close-up. No names, no site, no body: the standard shape of a story that either happened or was built to look like it did.",
    source: "Alien Archivist - The Quebec E.B.E. Photographs (https://alienarchivist.substack.com/p/quebec-ebe)",
    images: ["https://substackcdn.com/image/fetch/$s_!IO_3!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa1ab75f4-dfe3-41f8-992a-ad51fddfd396_2884x2158.png", "https://substack-post-media.s3.amazonaws.com/public/images/e1362c1a-9138-486b-9af3-00ba9fae4b9e_2868x2158.png", "https://substack-post-media.s3.amazonaws.com/public/images/fa3fee62-aca1-4bef-b2a4-dcb5a47a5016_2881x2158.png"]
  },
  {
    id: "alien-sighting-al-bielek-donn-thor-1983",
    name: "Al Bielek's Photos of 'Donn Thor' & the Montauk Bigfoot - Montauk, New York",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -71.8697, lat: 41.0699 },
    date: 1983,
    displayDate: "1943 / 1983",
    description: "[UNVERIFIED PHOTOS] Alfred Bielek (1927-2011) said he had been Edward Cameron, a Navy physicist aboard the USS Eldridge when the Philadelphia Experiment folded space on 12 August 1943, that he and his brother fell forty years forward into the Montauk Project of 1983, and that his body was age-regressed to an infant and sent back to grow up as Al Bielek. He published two photos of a man he called Donn Thor, brother of the Venusian Valiant Thor who had appeared at Howard Menger's High Bridge gathering in 1958, and a shot of the 'Montauk beast' the project allegedly conjured. Bielek's story is unprovable by design. What is provable is Camp Hero's radar dish, still standing, and the Navy's refusal to say what Montauk was for.",
    source: "Alien Archivist - Al Bielek's Photos of Venusian Donn Thor & the Montauk Bigfoot (https://alienarchivist.substack.com/p/al-bielek)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/d637a6d0-ed13-408e-a442-d393a20bd9e1_1280x720.png", "https://substack-post-media.s3.amazonaws.com/public/images/54624216-e7d9-4d0a-8b21-2c9c2cf71375_729x398.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/1641d291-282c-4a22-9516-69ffa8e2ce6e_1728x972.jpeg"]
  },
  {
    id: "alien-sighting-alien-in-a-cape-2026",
    name: "The 'Alien in a Cape' Video - Pennsylvania",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -77.7996, lat: 40.9699 },
    date: 2026,
    displayDate: "June 2026",
    description: "[UNVERIFIED FOOTAGE - LIKELY HOAX] In June 2026 a Pennsylvania man posting as 'Zeus' filmed a three-minute dog walk around his property, already convinced something was off. In two passes of the camera a small grey figure in what looks like a dark cape stands at the tree line; a bright orb drifts through the opening frames. Commenters named it 'the Commander' and 'Count Chocula'. In September the YouTuber Quirkzone visited and estimated the figure at under three feet. The exact location is withheld, the clip is phone-grade and the cape is doing a lot of work. Logged because the 'robed commander' motif keeps recurring in abduction testimony, and because the Grey hierarchy, if real, would dress its officers.",
    source: "Alien Archivist - The Alien-in-a-Cape Video (https://alienarchivist.substack.com/p/alien-in-a-cape) / Quirk Zone, 15 Sep 2026",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/f763a149-9fad-465d-b379-6e633186ffbf_2436x1314.png", "https://substack-post-media.s3.amazonaws.com/public/images/09a36435-a18c-4be4-b875-ce691c421966_1216x2158.png", "https://substack-post-media.s3.amazonaws.com/public/images/c2c41070-7d47-4cec-8b62-bae7d3ebfd90_1216x1314.png"]
  },
  {
    id: "alien-sighting-scott-caruthers-1963",
    name: "Scott Caruthers, 'The Man From Another Planet' - Catonsville, Maryland",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -76.7319, lat: 39.2721 },
    date: 1963,
    displayDate: "1963-2019",
    description: "Born Arthur Brook Crothers in 1945, discharged from the Army within a month of enlisting, Scott Caruthers spent the rest of his life telling the people closest to him that he was not from Earth. Wives recalled an Air Force uniform he had no right to, assassin stories, a Scottish childhood that never happened, and, from 1963, the quiet insistence to a sixteen-year-old girlfriend that he came from somewhere else. He later founded a cult-like following in Maryland, was accused of soliciting murder in 2000, and died in 2019 still believed by some. The Archivist's forty-image dossier is the fullest record of a man who used the saucer myth the way others use religion: as a licence.",
    source: "Alien Archivist - Scott Caruthers: The Man Who Said He Was From Another Planet (https://alienarchivist.substack.com/p/scott-caruthers)",
    images: ["https://substackcdn.com/image/fetch/$s_!Yo2O!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcdf37b8b-6057-4560-9d4a-89a17681292e_2400x1661.png", "https://substack-post-media.s3.amazonaws.com/public/images/54875188-17cb-44ce-b3ee-460c9029c1dc_620x752.png", "https://substack-post-media.s3.amazonaws.com/public/images/cdf37b8b-6057-4560-9d4a-89a17681292e_2400x1661.png"]
  },
  {
    id: "alien-sighting-ricky-b-akron-1981",
    name: "Ricky B., 'The Woman From Akron' - Atlanterra, Cadiz, Spain",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -5.7833, lat: 36.1167 },
    date: 1981,
    displayDate: "1981-1982",
    description: "In 1996 the Spanish journalist J. J. Benitez tracked down an American woman known only as Ricky B., who in 1981-82 had lived briefly on the Cadiz coast near Atlanterra with a Spanish engineer who believed she was not human. Tall, black-haired, blue-eyed, apparently about thirty, she claimed to come from a world called Akron, displayed knowledge the engineer could not explain, and vanished. Benitez's 1997 book reproduced the engineer's photographs of her. Benitez also investigated the El Condesito photos and wrote the Caballo de Troya novels; he is Spain's great collector of beautiful strangers who say they are from elsewhere, a type the Bible knew as the sons of God who found the daughters of men fair.",
    source: "Alien Archivist - Ricky B., The Woman Said to Be From Akron (https://alienarchivist.substack.com/p/ricky-b) / J. J. Benitez, Ricky B. (1997)",
    images: ["https://substackcdn.com/image/fetch/$s_!ECL6!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F17de6a4b-b10d-45cd-8037-09bc798f45ec_532x300.webp", "https://substack-post-media.s3.amazonaws.com/public/images/ac879c6a-73fb-4851-af67-db91eaa55faf_770x929.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/2b39df7f-4383-4212-b8f9-58706b18d391_532x300.webp"]
  },
  {
    id: "alien-sighting-dolores-barrios-1954",
    name: "Dolores Barrios, 'The Woman From Venus' - Giant Rock, California",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -116.3886, lat: 34.3325 },
    date: 1954,
    displayDate: "4 Apr & 7-8 Aug 1954",
    description: "At George Van Tassel's first Interplanetary Spacecraft Convention at Giant Rock on 4 April 1954, and again at the Mount Palomar convention that August, a striking dark-haired woman named Dolores Barrios appeared with two companions, Donald Morand and Bill Jarmarkt. Brazilian journalist Joao Martins identified her as a dress designer from Manhattan Beach; the crowd decided the three were Venusians, since they looked exactly like the beings Adamski had described. Barrios denied it. Don Dwiggins of the Los Angeles Daily News photographed her, and decades later Raymond Keller published two more pictures of himself with her. She is the face of the contactee era's central fantasy: that the visitors are already here, and beautiful.",
    source: "Alien Archivist - Dolores Barrios, The Woman Rumored to Be From Venus (https://alienarchivist.substack.com/p/dolores-barrios) / Los Angeles Daily News, Apr 1954",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/32e5282b-aeb3-48bb-a0fd-bdb8deff7e7f_834x570.png", "https://substack-post-media.s3.amazonaws.com/public/images/1124d564-f42d-4617-8f91-3e9cbd84d94a_1599x1048.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/fe427af7-6b68-4299-aeb6-2d26c1e7bd7b_600x515.jpeg"]
  },
  {
    id: "alien-sighting-vivenus-1960",
    name: "VIVenus, 'The Starchild From Venus' - New York",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -73.9857, lat: 40.7484 },
    date: 1960,
    displayDate: "24 Sep 1960 - 1982",
    description: "Vivenus told the Ohio journalist Mary Hyre in 1967 that she had arrived on Earth at 10 p.m. on 24 September 1960 aboard a saucer she called a 'Swoope', landing near New York on the day an Earth woman who was her exact double killed herself. She took the dead woman's place, name and Social Security number, and lived with her parents without telling them. She toured America preaching God and love, ran a 'Vote for God' campaign in 1980 and published VIVenus: Starchild in 1982. Hyre is the reporter who covered Mothman in Point Pleasant. Whether Vivenus was a walk-in, a grief case or a performance, her claim, a spirit taking over a body at the moment of death, is the oldest possession story there is, dressed in 1960s space-age clothes.",
    source: "Alien Archivist - VIVenus: The Woman Who Claimed to Be From Venus (https://alienarchivist.substack.com/p/vivenus) / Mary Hyre, Athens Messenger (1967)",
    images: ["https://substackcdn.com/image/fetch/$s_!jVfA!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8d6d0937-0ac1-4b1a-b3e9-9207ab1efc8f_726x725.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/b25f72e6-bc90-47a1-8fe9-fad292198a2f_655x778.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/cdfbbad9-fb67-47f8-ae03-49b841c3fa0c_682x778.jpeg"]
  },
  {
    id: "alien-sighting-takeo-kobayashi-1981",
    name: "Takeo Kobayashi's Robot-like Humanoid & 'Jetpack' UFO Photos - Yakumo, Hokkaido",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: 140.2667, lat: 42.25 },
    date: 1981,
    displayDate: "14 Aug 1981",
    description: "[UNVERIFIED PHOTOS] Takeo Kobayashi, an architectural designer in Yakumo, Hokkaido, began watching the sky in 1976 after a UFO manoeuvred over his house, and from a hill he called 'UFO Ginza' took tens of thousands of photographs over the following years, convinced the town lay at the end of a flight path. About 8 p.m. on 14 August 1981 he photographed a luminous object and, beside it, a stiff, helmeted, robot-like figure; other frames show a small craft with what looks like a jetpack rider. The case was preserved by Albert Rosales and reconstructed by the Archivist from Japanese sources. Japan's 1970s-80s humanoid photographs (Shioda, Kobayashi) share a look: not Greys, but armoured things.",
    source: "Alien Archivist - Takeo Kobayashi's Robot-like Humanoid, 'Jetpack' UFO & Other Photographs (https://alienarchivist.substack.com/p/takeo-kobayashi) / Albert S. Rosales humanoid catalogue",
    images: ["https://substackcdn.com/image/fetch/$s_!JaRk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffd49a8af-e230-4c56-a8d8-ee4bd6de082e_2458x1743.png", "https://substack-post-media.s3.amazonaws.com/public/images/82564838-f734-4bd2-bda4-b26daa6bdf84_2886x2158.png", "https://substack-post-media.s3.amazonaws.com/public/images/a1456a6f-1209-4db4-81f6-aed8350ea9ea_724x750.png"]
  },
  {
    id: "alien-sighting-alberto-perego-1957",
    name: "Alberto Perego's Extraterrestrial Pilot & UFO Cockpit Photos - Francavilla al Mare, Italy",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: 14.2894, lat: 42.4203 },
    date: 1957,
    displayDate: "Oct 1957 - 1958",
    description: "[UNVERIFIED PHOTOS] Alberto Perego was a career Italian diplomat who, after watching formations of white objects over Rome on 6 November 1954, founded CISAER and became the most respectable man in Italian ufology. In 1963 he published photographs he said were taken inside a disc that landed twice on the beach at Francavilla al Mare in October 1957, when two men known to him were invited aboard, and a separate image of the craft's pilot: a long-faced humanoid in a fitted suit. Perego's cockpit frames, with their curved consoles and lit panels, are either the first interior photographs of a UFO or the most elaborate contactee set-dressing of the 1950s. He staked a consular reputation on the former.",
    source: "Alien Archivist - Alberto Perego's Extraterrestrial Pilot & UFO Cockpit Photographs (https://alienarchivist.substack.com/p/alberto-perego) / A. Perego, Sono extraterrestri (1963)",
    images: ["https://substackcdn.com/image/fetch/$s_!M41f!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F097cc008-7228-4d7a-9540-83270fb3b327_442x640.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/38b04403-c412-473d-bc24-72bb917a2018_625x245.jpeg"]
  },
  {
    id: "alien-sighting-giorgio-bongiovanni-2024",
    name: "Giorgio Bongiovanni's Adoniesis Photographs & Stigmata - Porto Sant'Elpidio, Italy",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: 13.7581, lat: 43.2589 },
    date: 2024,
    displayDate: "1989-2024",
    description: "[UNVERIFIED PHOTOS] At thirteen Giorgio Bongiovanni met the Catania contactee Eugenio Siragusa and inherited his cosmic doctrine, his 1972 photograph of the 'being of light' Adoniesis, and eventually his mission. In 1989, after an encounter with a luminous being in Portugal, Bongiovanni began bleeding from hands, feet, forehead and side; the wounds have never been medically authenticated or examined by the Vatican, and he has carried them on television for thirty-five years. In 2024 he released new photographs he says show Adoniesis returned. A man who fuses Fatima, the stigmata and the space brothers into one ministry is either the clearest example of the 'Marian UFO' hypothesis or the clearest warning about it.",
    source: "Alien Archivist - Giorgio Bongiovanni's Adoniesis Photographs, the Being of Light Returns (https://alienarchivist.substack.com/p/giorgio-bongiovanni)",
    images: ["https://substackcdn.com/image/fetch/$s_!Q5CA!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe96588aa-0af0-4a20-ba52-991ce2c8fdeb_800x597.png", "https://substack-post-media.s3.amazonaws.com/public/images/e96588aa-0af0-4a20-ba52-991ce2c8fdeb_800x597.png", "https://substack-post-media.s3.amazonaws.com/public/images/b3355521-b557-4f5d-8eb7-fe7a6b3eeafd_794x596.png"]
  },
  {
    id: "alien-sighting-stella-lansing-1967",
    name: "Stella Lansing's UFOs, 'Occupants' & Anomalies - Palmer, Massachusetts",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: -72.3287, lat: 42.1584 },
    date: 1967,
    displayDate: "18 Feb 1967 - 1970s",
    description: "[UNVERIFIED PHOTOS] On 18 February 1967 Stella Lansing filmed yellow-orange lights near the power lines outside Palmer, Massachusetts, with an 8mm camera. When the film was examined frame by frame in 1968, four small humanoid figures, the 'Occupants', appeared in frames she had not seen with her eyes. Over the next decade she produced the 'UFOnaut', 'Pete the Ghost', 'the Monk' and recurring clock-face formations of light, all studied by the psychiatrist Berthold Schwarz and published in Flying Saucer Review. Lansing was never caught faking and never explained; Schwarz concluded the phenomenon was attached to her, not to Palmer. Things that appear on film but not to the eye are the signature of the whole paranormal, from spirit photography to this.",
    source: "Alien Archivist - Stella Lansing's UFOs, Occupants, and Other Anomalies (https://alienarchivist.substack.com/p/stella-lansing) / B. E. Schwarz, Flying Saucer Review",
    images: ["https://substackcdn.com/image/fetch/$s_!pWcc!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc8dbf726-0aca-43ed-a8f0-e1193ca71d71_556x559.png", "https://substack-post-media.s3.amazonaws.com/public/images/2655a1c6-a114-4a3e-b594-4ff1a146a580_1100x781.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/68e223fc-c6a3-4324-b22b-71a742de62bc_2887x2158.png"]
  },
  {
    id: "alien-sighting-nazca-citadel-2015",
    name: "Leandro Rivera's Nazca Mummies & the 'Nazca Citadel' - Nazca, Peru",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -74.9333, lat: -14.8333 },
    date: 2015,
    displayDate: "2015-2024",
    description: "The tridactyl mummies shown to the world in 2017 came out of the ground two years earlier, dug by the tomb-raider Leandro Rivera ('Mario') from a cliffside complex he calls the Nazca Citadel, whose two entrances he has mapped and whose chambers he filmed before the specimens were sold on. Rivera was convicted in 2022 of damaging public monuments and given a four-year suspended sentence. The Archivist's set is the complete raw record: the mantis, reptilian and 'hybrid' bodies, the small tridactyls allegedly filmed still moving, the red-eyed specimen, and four minutes of the looters walking the walls. Whatever the mummies are, this is where they were taken from, and nobody official has been inside.",
    source: "Alien Archivist - Leandro Rivera's Nazca Mummies, Inside the Nazca Citadel (https://alienarchivist.substack.com/p/nazca-citadel) / Reuters 2024",
    images: ["https://substackcdn.com/image/fetch/$s_!7HUo!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F067b0c92-a658-4fb0-b764-92b2ce087c87_369x491.png", "https://substack-post-media.s3.amazonaws.com/public/images/371f238b-92ea-4ff2-83ed-0dd09098edf5_1375x1003.png", "https://substack-post-media.s3.amazonaws.com/public/images/4525dd62-24fc-4acf-8ad8-fd4e0b64ae66_2956x1591.png"]
  },
  {
    id: "alien-sighting-oscar-arredondo-la-alberca-1992",
    name: "Oscar Arredondo's 'Martian of La Alberca' Photograph - Valle de Santiago, Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -101.1911, lat: 20.3886 },
    date: 1992,
    displayDate: "April 1992",
    description: "[UNVERIFIED PHOTOS] Valle de Santiago sits among the Seven Luminaries, a ring of volcanic crater lakes in Guanajuato with a long local reputation for giant vegetables, lights and odd visitors. In April 1992 the town photographer Oscar Arredondo Ramirez, camping inside the La Alberca crater with UFO researchers, took a series of frames showing a slender humanoid on the crater wall. The tabloid Cuestion Policiaca ran them in October under 'They photographed an extraterrestrial!' and the 'marcianito de La Alberca' became a regional legend. A photographer by trade and a crater with a reputation make for an easy sceptical read; the Luminaries' folklore predates the camera by centuries.",
    source: "Alien Archivist - Oscar Arredondo's 'Martian of La Alberca' Photograph (https://alienarchivist.substack.com/p/oscar-arredondo) / Cuestion Policiaca No. 104 (1992)",
    images: ["https://substackcdn.com/image/fetch/$s_!QvqN!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e6c3efa-3f3e-4273-b25b-c1cfecdd1134_623x992.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/2e6c3efa-3f3e-4273-b25b-c1cfecdd1134_623x992.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/5e27a017-6c3f-4a3b-a6f2-d138d5b8bfca_1307x1157.jpeg"]
  },
  {
    id: "alien-sighting-dorothy-izatt-1974",
    name: "Dorothy Izatt's Alien Images - Richmond, British Columbia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -123.1336, lat: 49.1666 },
    date: 1974,
    displayDate: "9 Nov 1974 onward",
    description: "[UNVERIFIED PHOTOS] At 4 a.m. on 9 November 1974 Dorothy Izatt, a Richmond, B.C. housewife, woke to a huge craft over her house, and for the next thirty years filmed what came after: more than 30,000 feet of Super-8 showing lights, discs and, in a handful of frames, figures. The 'clipboard alien' stands at a window in the side of a disc with a rectangular object against its chest; another frame shows a being 'doing something to the outside of his craft'. Kodak and film analysts found single frames exposed in ways the camera should not allow. Izatt was devoutly religious, never sold anything and died in 2016 still filming; Capturing the Light (2008) is her documentary. Lansing and Izatt are the same case twice: a woman, a camera, and things the eye does not see.",
    source: "Alien Archivist - Dorothy Izatt's Alien Images (https://alienarchivist.substack.com/p/dorothy-izatt) / Contact with Beings of Light (Peter Guttilla)",
    images: ["https://substackcdn.com/image/fetch/$s_!8q3S!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbb41d159-2c74-440b-bb6d-8f0dcecb3bd5_517x451.png", "https://substack-post-media.s3.amazonaws.com/public/images/bb41d159-2c74-440b-bb6d-8f0dcecb3bd5_517x451.png", "https://substack-post-media.s3.amazonaws.com/public/images/77c2ab51-d5ad-4ea5-9176-f9e51d369844_500x400.jpeg"]
  },
  {
    id: "alien-sighting-hugo-batallanos-1998",
    name: "Hugo Batallanos' 'Beings of Pernia' Photographs - San Salvador de Jujuy, Argentina",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -65.3071, lat: -24.1958 },
    date: 1998,
    displayDate: "Late 1990s",
    description: "[UNVERIFIED PHOTOS] In the late 1990s the Argentine contactee Hugo Batallanos and his family, who practised group meditation to reach non-human intelligences and founded the Centro de Estudios Cosmobiologicos, began producing photographs of translucent figures standing among them during contact sessions in San Salvador de Jujuy. They said the beings came from a place called Pernia and were interdimensional rather than extraterrestrial, able to condense into visibility long enough for a shutter. Jujuy, in the Andean north-west, is Argentina's contactee capital; Alfa Bidondo's 'Killmer' was photographed in the same city the following year. Spirits summoned by a family in meditation and caught on film is a seance with new vocabulary.",
    source: "Alien Archivist - Hugo Batallanos' Alien Apparition Photographs (https://alienarchivist.substack.com/p/hugo-batallanos)",
    images: ["https://substackcdn.com/image/fetch/$s_!tTa1!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5e110104-1123-43d9-8e06-9d75d718b93e_1280x720.png", "https://substack-post-media.s3.amazonaws.com/public/images/86988183-f4e1-4c15-9a0a-d85bfc410dca_2851x2125.png", "https://substack-post-media.s3.amazonaws.com/public/images/3224082e-c1c1-42ea-8fad-d36d9eb104b2_640x480.png"]
  },
  {
    id: "alien-sighting-boyd-bushman-2014",
    name: "Boyd Bushman's Area 51 Alien Photographs & 'Spirit of an E.T.' - Area 51, Nevada",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -115.8111, lat: 37.235 },
    date: 2014,
    displayDate: "Aug 2014",
    description: "[UNVERIFIED PHOTOS - PROP] Boyd Bushman, a retired Lockheed Martin senior scientist with real patents, gave a deathbed interview in August 2014 describing aliens at Area 51: four and a half to five feet tall, long fingers, webbed toes, three ribs, telepathic, at least eighteen of them working with the government. He held up photographs a friend had taken 'with a camera I provided', and one of a ghostly figure beside a friend that he called the spirit of a dead extraterrestrial. The main photos match a Walmart Halloween doll to the stitching, and the Archivist includes the comparison. A credentialed engineer dying on camera with a toy is the saddest shape disinformation takes, whether he was the dupe or the vector.",
    source: "Alien Archivist - Boyd Bushman's 'Spirit of an E.T.' & Alien Photographs (https://alienarchivist.substack.com/p/boyd-bushman)",
    images: ["https://substackcdn.com/image/fetch/$s_!6qhT!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbb790cbd-c6af-47d1-8f15-05a95b6c299d_585x452.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/bb790cbd-c6af-47d1-8f15-05a95b6c299d_585x452.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/3de09481-d6bd-4160-a8ed-d6540e785c9c_950x634.jpeg"]
  },
  {
    id: "alien-sighting-eugenio-siragusa-adoniesis-1972",
    name: "Eugenio Siragusa's Adoniesis, 'the Being of Light' - Mount Etna, Sicily",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: 15.087, lat: 37.5079 },
    date: 1972,
    displayDate: "1952-1972",
    description: "[UNVERIFIED PHOTO] Eugenio Siragusa, a Catania customs clerk, was struck by a beam from a luminous globe on 25 March 1952, and on 30 April 1962 on the slopes of Etna met two silver-suited beings, Ashtar Sheran and Ithacar, who gave him a message for the world's governments. In 1972 he produced a photograph of a glowing, long-haired figure he called Adoniesis, a Christ-like 'being of light', and built a movement, the Centro Studi Fratellanza Cosmica, around it. Ashtar Sheran is the same 'Ashtar Command' channelled across the contactee world since 1952; the name is Ashtoreth with a title. Siragusa's heir Bongiovanni carries the photo and the stigmata to this day.",
    source: "Alien Archivist - Eugenio Siragusa's Adoniesis Photograph (https://alienarchivist.substack.com/p/adoniesis)",
    images: ["https://substackcdn.com/image/fetch/$s_!ijCX!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F15e6878a-de49-4870-aec3-d560bdd16dcb_714x814.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/15e6878a-de49-4870-aec3-d560bdd16dcb_714x814.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/fa495fbe-ecc1-4f40-8099-4598e75a5d92_541x800.jpeg"]
  },
  {
    id: "alien-sighting-robbert-van-den-broeke-2004",
    name: "Robbert van den Broeke's Paranormal Alien Photographs - Hoeven, Netherlands",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: 4.5833, lat: 51.5833 },
    date: 2004,
    displayDate: "May 2004 - 2014",
    description: "[UNVERIFIED PHOTOS] Robbert van den Broeke, the Dutch medium who says he senses crop circles before they form in the fields around Hoeven, claimed by 2004 to photograph beings invisible to the eye. On 6 May 2004, feeling a presence in his parents' house, he shot a sequence of a mist gathering near an armchair; in the fifth frame a large-headed figure stands in front of his nephew's framed photograph. It returned at 4 a.m. two days later. Over the next decade he produced hundreds of such images: Greys, deceased relatives, 'light beings'. Dutch sceptics caught him with doctored photos in 2005; crop-circle researchers kept him. A medium, a circle-maker and an alien photographer in one man is the whole case for the phenomena being a single thing.",
    source: "Alien Archivist - Robbert van den Broeke's Paranormal Alien Photographs (https://alienarchivist.substack.com/p/robbert-van-den-broeke)",
    images: ["https://substackcdn.com/image/fetch/$s_!uR_q!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fefe48dab-d612-403d-bbda-e4593997a9b7_400x379.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/60c67894-d380-4d7d-8177-cf054642eb06_1400x860.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/0971f2d2-f28d-4ef3-bf4d-d70f191539e8_1204x1135.png"]
  },
  {
    id: "alien-sighting-ellensburg-webcam-grey-2016",
    name: "The Webcam Small Grey Photo (MUFON 80268) - Ellensburg, Washington",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Ghosts & Hauntings"],
    type: "Point",
    coordinates: { lng: -120.5478, lat: 46.9965 },
    date: 2016,
    displayDate: "17 Jun 2016",
    description: "[UNVERIFIED PHOTO] On a Saturday night in June 2016 an Ellensburg man was video-chatting from a dark bedroom lit only by the bathroom; his friend on the other end grabbed a screenshot of a small figure standing directly behind him. He filed it as MUFON Case 80268 in November, adding that a marble-topped table had moved on its own, that there were bangs and shadows in the house, that his daughter had seen a 'tall man' by the fireplace, and that his roommate had watched two UFOs toward Mount Rainier three nights earlier. Center State Paranormal called the figure a Grey. A haunting and a visitation in the same house, reported in the same breath, is more common than either field admits.",
    source: "Alien Archivist - Webcam Small Grey Photo (https://alienarchivist.substack.com/p/video-chat-alien) / MUFON Case No. 80268",
    images: ["https://substackcdn.com/image/fetch/$s_!zuEV!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd463577f-d181-44a6-a252-2ae06de669c8_1770x1095.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/d463577f-d181-44a6-a252-2ae06de669c8_1770x1095.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/1f998174-aaa8-4472-addd-5b194419aaf1_585x318.jpeg"]
  },
  {
    id: "alien-sighting-giichi-shioda-1975",
    name: "Giichi Shioda's Luminous Humanoid Photographs - Kawanoe, Ehime, Japan",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: 133.5667, lat: 34.0167 },
    date: 1975,
    displayDate: "24-31 Mar 1975",
    description: "[UNVERIFIED PHOTOS] On 24 March 1975 the photographer Giichi Shioda saw a small shadow hovering over a coastal landfill at Kawanoe and was hit by a crushing headache. On the 30th a pink light hovered for thirty seconds and vanished. On the 31st he came back with a Nikkormat, a 200mm Nikkor and a tripod; at 11 p.m. the headache returned, flashing white, blue and red lights appeared a hundred metres off with a high electronic whine, and he shot a glowing, upright figure with a rounded head, then two of them. The headache-as-herald is reported from Hessdalen to Skinwalker Ranch, a physiological warning that something is about to show itself, which is not how hoaxes usually begin.",
    source: "Alien Archivist - Giichi Shioda's Luminous Humanoid Photos (https://alienarchivist.substack.com/p/shioda-luminous-humanoid)",
    images: ["https://substackcdn.com/image/fetch/$s_!K7Z6!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc4766e14-f11f-4a77-9f41-6a86e2dd0c13_1399x1161.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/07ba319a-eb86-4d49-80a0-30a7df4e52f1_2343x3569.png", "https://substack-post-media.s3.amazonaws.com/public/images/c4766e14-f11f-4a77-9f41-6a86e2dd0c13_1399x1161.jpeg"]
  },
  {
    id: "alien-sighting-alfa-bidondo-kemit-2005",
    name: "Alfa Bidondo's 'Kemit' Dimensional Alien Photo - Lima, Peru",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -77.0428, lat: -12.0464 },
    date: 2005,
    displayDate: "Jan 2005",
    description: "[UNVERIFIED PHOTO] In January 2005, staying at the Hotel San Remo in Lima for the Second World UFO Forum, the Argentine contactee Alfa Bidondo woke at two or three in the morning to a voice repeating 'I am Kemit', saw nothing, and was told 'take a photo here'. He shot the empty room three times; in one frame a faceted, translucent figure stands by the chair. He told the Archivist the story himself. Bidondo's cosmology, that Kemit and the Krona 'manipulate matter through consciousness' and that we are projections of a cosmic mind, is standard New Age monism. A voice in the dark instructing a man to photograph an empty chair is also a standard description of something else.",
    source: "Alien Archivist - Alfa Bidondo's 'Kemit', The Dimensional Alien Photo (https://alienarchivist.substack.com/p/kemit) / interview with Alfa Bidondo",
    images: ["https://substackcdn.com/image/fetch/$s_!FlvH!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd5234f08-75e8-4391-804a-9a6e16752303_1600x1199.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/d5234f08-75e8-4391-804a-9a6e16752303_1600x1199.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/828dd1b3-1341-44f8-b6eb-6bb2869237a0_1890x1417.jpeg"]
  },
  {
    id: "alien-sighting-alfa-bidondo-killmer-1999",
    name: "Alfa Bidondo's 'Killmer' Alien Photograph - San Salvador de Jujuy, Argentina",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -65.2871, lat: -24.1758 },
    date: 1999,
    displayDate: "1999",
    description: "[UNVERIFIED PHOTO] In 1999, in San Salvador de Jujuy, Alfa Bidondo says he made contact with a civilisation called Krona, 'a hundred thousand years ahead of us', and asked the being who named itself Killmer whether it would be photographed. The resulting frame shows a tall pale form with a domed head against a night sky. He sent the negatives to Wendelle Stevens, the retired USAF colonel who vetted the Meier photos, who kept them and said he was 'impacted'. Stevens' approval was the contactee world's seal of authenticity for forty years and is worth exactly that. Jujuy produced Batallanos' Pernia beings the year before; the province is either a window or a workshop.",
    source: "Alien Archivist - Alfa Bidondo's 'Killmer' Alien Photograph (https://alienarchivist.substack.com/p/killmer) / interview with Alfa Bidondo",
    images: ["https://substackcdn.com/image/fetch/$s_!7OGY!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2afc9806-ddf6-4464-bf5c-656c95e5d945_1292x915.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/2afc9806-ddf6-4464-bf5c-656c95e5d945_1292x915.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/c13f0dac-bd27-4aa5-9254-e9e0413e6aa4_1298x1200.jpeg"]
  },
  {
    id: "alien-sighting-ralph-lael-1961",
    name: "Ralph Lael's Alien Mummy - Morganton, North Carolina",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: -81.7230, lat: 35.7980 },
    date: 1961,
    displayDate: "1961-1978",
    description: "Ralph Lael (1909-1978), a furniture salesman who ran the Outer Space Rock Shop Museum on Highway 181 near Morganton, North Carolina, said that in 1961-1962 he made contact with the Brown Mountain Lights, which answered his questions by moving up for yes and sideways for no. He described a hidden entrance into a crystal-walled chamber under the mountain, Venusians who told him mankind came from a destroyed planet called Pewam, and a two-day flight to Venus in October 1962. He also claimed to have carried out the mummified body of a three-to-four-foot being with an enlarged head, which he showed in a glass-covered coffin. Timothy Green Beckley photographed it in December 1968. After Lael died the shop was demolished and the mummy vanished; a 2026 search of Beckley's papers found no negative. One photograph and a 28-page booklet remain.",
    source: "Alien Archivist - Timothy Green Beckley's Photograph of Ralph Lael's Alien Mummy (https://alienarchivist.substack.com/p/ralph-lael) / Ralph I. Lael, The Brown Mountain Lights (1965) / Timothy Green Beckley, 'The Man on Brown Mountain,' UFO Magazine, April 2008 / Joshua P. Warren, Brown Mountain Lights: A Viewing Guide (2013) / David Marler, NUFOHRC, correspondence, 15 Nov 2026",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/a8843314-acf7-423f-9c15-9811ff83dcfb_726x1299.png", "https://substack-post-media.s3.amazonaws.com/public/images/ab9a6f46-456a-492a-90bf-7d8c9669fde8_491x689.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/b4fb1e74-81c5-4444-a745-2c02877a6169_779x614.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/ralph-lael"
  },
  {
    id: "alien-sighting-boldt-organ-pipe-1979",
    name: "O. F. Boldt's 'Prehistoric Man' Photograph - Organ Pipe Cactus National Monument, Arizona",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Cryptid Sightings"],
    type: "Point",
    coordinates: { lng: -112.8005, lat: 31.9548 },
    date: 1979,
    displayDate: "Before May 1979",
    description: "[UNVERIFIED PHOTO] O. F. Boldt, a retired amateur photographer from Doyle, Tennessee, probably Ovra Fedrick 'Red' Boldt (1924-1991), shot nearly 400 scenery slides at Organ Pipe Cactus National Monument near the Mexican border and found in one a figure he insisted had not been there: about six feet tall and 250 pounds or more, with a very large head, a loincloth and hide footwear, standing in knee-high grass some sixteen feet away. He took the slide to Northern Arizona University, where anthropology head William B. Griffen and colleagues questioned him for five hours, found him sincere and shaken, and judged the face 'a classic case of acromegaly': a real man Boldt photographed without noticing. Beyond Reality ran the story in May-June 1979 as 'Photographing Another Dimension.' Griffen's explanation needs no other dimension, and the original slide is lost.",
    source: "Alien Archivist - O. F. Boldt's Photograph of a Prehistoric Man From Another Dimension (https://alienarchivist.substack.com/p/o-f-bolt) / Gary Parsons, 'Photographing Another Dimension,' Beyond Reality No. 37, May-June 1979, pp. 20-22, 54 / The Arizona Republic, interview with William B. Griffen (date unidentified)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/0618cc34-4858-4c09-b8ec-60b837d8e7f6_805x583.png", "https://substack-post-media.s3.amazonaws.com/public/images/f019738d-0f13-4051-ae39-a8e0aada6b92_960x1290.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/o-f-bolt"
  },
  {
    id: "alien-sighting-beckjord-igor-linda-1979",
    name: "Jon-Erik Beckjord's 'Igor & Linda' Photograph - El Dorado National Forest, California",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Cryptid Sightings"],
    type: "Point",
    coordinates: { lng: -120.3000, lat: 38.8500 },
    date: 1979,
    displayDate: "1979",
    description: "[UNVERIFIED PHOTO] Jon-Erik Beckjord (1939-2008), Bigfoot hunter and San Francisco museum owner, photographed children fishing at a pond in the Sierra Ponds area of El Dorado National Forest in 1979, using a Minolta and Panatomic-X film. In the prints he later found humanoid shapes among the rocks and brush some 235 feet away, among them a pair beside a sequoia he named Igor and Linda: broad flat heads, long muzzles, large dark oval eyes. Nobody had seen them at the time. In October 2003 a Monaco Film Labs manager found no manipulation of the negatives but could not say what they showed, and biologist Thomas Tomasi warned that at that enlargement inanimate objects could pass for creatures. Beckjord eventually counted seventeen 'unclassified creatures' at one campsite; film grain and the eye's habit of finding faces account for most of them.",
    source: "Alien Archivist - Jon-Erik Beckjord's Alien Photograph: Igor & Linda (https://alienarchivist.substack.com/p/jon-erik-beckjord) / Jon-Erik Beckjord, original photographic archive, Beckjord.com, October 2003 / Monaco Film Labs, photographic negatives statement, 14 Oct 2003 / Dr. Thomas Tomasi, letter to Beckjord, 28 Oct 2003 / Luis Ruiz Noguez, 'Los extraterrestres de Beckjord,' 2006",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/856b9dfb-d1cd-4bcc-bc34-ae15ad5c3f93_480x389.png", "https://substack-post-media.s3.amazonaws.com/public/images/fc26046b-c822-4799-b131-773822d0fa22_600x501.png", "https://substack-post-media.s3.amazonaws.com/public/images/c107a367-edae-4103-90ec-5307587eee4d_467x600.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/jon-erik-beckjord"
  },
  {
    id: "alien-sighting-blackbaum-martian-1931",
    name: "Professor James Blackbaum's Martian Visitor - Hollywood, California",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "The Occult"],
    type: "Point",
    coordinates: { lng: -118.3267, lat: 34.0983 },
    date: 1931,
    displayDate: "By Mar 1931",
    description: "[NEWSPAPER STORY] In March 1931 The Occult Digest, crediting the Hollywood News, reported that Professor James Blackbaum, a Hollywood astrologer who had spent thirty years designing a planetary perpetual-motion machine, had been visited by a man from Mars. After a violent noise at the window, a nine-foot figure in a dark, fireproof-looking suit stood in his room, wearing a tall brimless hat topped by a turning weathervane for navigating different winds. It built a working model of his machine, said meteors were Martian shells carrying writing, told him to finish his writing, and vanished with another shudder of the window. Blackbaum then went looking for investors and a Paris prize for messages from Mars. A visitor who appears in a closed room and blesses the host's life work is an old pattern, and not a reassuring one.",
    source: "Alien Archivist - Professor James Blackbaum's 9-Foot-Tall Martian Encounter (https://alienarchivist.substack.com/p/james-blackbaum) / The Occult Digest, Vol. 7, No. 3, March 1931, p. 31, 'Martian Visits Star Gazer' (credited to the Hollywood News)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/54dd63d1-8f33-45b2-9f57-e3e673987b38_621x833.png", "https://substack-post-media.s3.amazonaws.com/public/images/8b194d5b-2202-4a79-897d-e220d78364da_1199x1312.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/james-blackbaum"
  },
  {
    id: "alien-sighting-casino-aliens-1994",
    name: "The Casino Alien Photographs - Las Vegas, Nevada",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -115.1728, lat: 36.1147 },
    date: 1994,
    displayDate: "1994 (frames stamped 11-10-94)",
    description: "[UNVERIFIED PHOTOS] A security guard watching the monitors at an unnamed Las Vegas casino reportedly saw two or three figures about five feet tall, with large bald heads, dark eyes, small noses and mouths and white robes, standing by a card table or playing games while the gamblers around them paid no attention. One of them looked straight up at the hidden camera. A man in black is said to have taken the recordings, but the guard first photographed the screen; the surviving frames are stamped 11-10-94. Preston Dennett published the story in UFOs over Nevada (2014), dating it to the mid-1980s, and Miesha Johnston reposted it in 2018 as involving a member of her experiencer group. Guard, casino and tape all remain unnamed or missing, which leaves two blurred screen photographs and a good story.",
    source: "Alien Archivist - The Casino Alien Photographs (https://alienarchivist.substack.com/p/casino-aliens) / Preston Dennett, UFOs over Nevada (2014) / Preston Dennett, Not from Here: Selected UFO Articles, Volume One (2016) / Miesha Johnston, 'Aliens in Casinos,' 5 July 2018",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/2c0c19e5-9fbd-425e-938a-a679460e3e55_502x393.png", "https://substack-post-media.s3.amazonaws.com/public/images/ac07fec3-4181-4741-b3ed-ad961597b77f_736x546.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/casino-aliens"
  },
  {
    id: "alien-sighting-woman-from-mars-brady-lake-1894",
    name: "Abby Ann Judson's 'Woman From Mars' - Brady Lake, Ohio",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "The Occult"],
    type: "Point",
    coordinates: { lng: -81.3168, lat: 41.1606 },
    date: 1894,
    displayDate: "Sep 1894",
    description: "In the Banner of Light of 15 September 1900, the Spiritualist lecturer Abby Ann Judson recalled walking arm in arm one evening at the Lake Brady camp in Ohio, in 1894, with a fellow lecturer who told her she 'was not of the race of earth, but was from the planet Mars.' Sent by advanced spirits to instruct humanity, the woman read Judson's interest in Burns, Victor Hugo and Confucius as memories of past lives. Judson was unconvinced and named no one, calling her only 'one of our most eloquent speakers.' The Archivist builds a case for the trance lecturer Cora L. V. Richmond, whose 1887 book The Soul described 'messengers from the planet Mars' and who spoke at the camp's closing week alongside Judson. No document names her outright; the circumstantial fit is close.",
    source: "Alien Archivist - Abby Ann Judson's 'Woman From Planet Mars' (https://alienarchivist.substack.com/p/woman-from-planet-mars) / Banner of Light, 22 Sep 1894 and 15 Sep 1900 / The Progressive Thinker, 1 and 15 Sep 1894 / Cora L. V. Richmond, The Soul (1887) / H. D. Barrett, Life Work of Mrs. Cora L. V. Richmond (1895)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/647530aa-deb3-4886-b3aa-b6e8c17944ea_1051x1509.png", "https://substack-post-media.s3.amazonaws.com/public/images/d623c3d8-021c-42ed-9946-4a2c47702ef5_805x1230.png", "https://substack-post-media.s3.amazonaws.com/public/images/752ef5aa-3a06-4c73-9e50-5f120eddb9e4_790x500.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/woman-from-planet-mars"
  },
  {
    id: "alien-sighting-star-caesar-1992",
    name: "Phillip Mackin Bailley, 'Star Caesar' - Washington, D.C.",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies"],
    type: "Point",
    coordinates: { lng: -77.0047, lat: 38.8887 },
    date: 1992,
    displayDate: "1992-2001",
    description: "Phillip Mackin Bailley was a Washington, D.C. attorney indicted on 9 June 1972 over a prostitution operation tied to the Columbia Plaza apartments near the Watergate, eight days before the burglary. He pleaded guilty to a Mann Act charge, served time and was disbarred. Through Jim Hougan's Secret Agenda (1984) and Silent Coup (1991) he became a key source for the theory that the break-in was about call girls, and in 1991 he briefed G. Gordon Liddy. In 1992 he told a Library of Congress guard he was Star Caesar, a detail the Fourth Circuit recorded in Wells v. Liddy (1999). Testifying in Baltimore in January 2001, he said he had believed he was an alien awaiting a ship home to Alpha Centauri, and called it a hallucination. The courts weighed his reliability accordingly.",
    source: "Alien Archivist - Phillip Mackin Bailley, the Attorney Who Claimed to Be Star Caesar (https://alienarchivist.substack.com/p/star-caesar) / Wells v. Liddy, 186 F.3d 505 (4th Cir. 1999) / Manuel Roig-Franzia, 'Disbarred Lawyer Testifies in Liddy Trial,' The Washington Post, 23 Jan 2001 / The Evening Star, 9-10 Jun 1972 / Jim Hougan, Secret Agenda (1984)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/2462378e-e6dd-4238-b14e-be13550162ce_3590x2875.png", "https://substack-post-media.s3.amazonaws.com/public/images/f4b09a0d-11c9-41e9-8d42-0067e6fae664_789x607.png", "https://substack-post-media.s3.amazonaws.com/public/images/2bae2e5e-59b0-4825-95a2-14f30796cae3_2071x1584.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/star-caesar"
  },
  {
    id: "alien-sighting-cynthia-appleton-1957",
    name: "Cynthia Appleton's 'Venus Baby' - Aston, Birmingham, England",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -1.8991, lat: 52.5052 },
    date: 1957,
    displayDate: "1957-1960",
    description: "Cynthia Appleton, a Birmingham housewife, said that on 18-19 November 1957 a tall, fair-haired man in a metallic grey suit appeared inside her home on Fentham Road, Aston, spoke to her telepathically and named his world Gharnasvarn, which she took to be Venus. Dr. John Dale investigated, and Flying Saucer Review reported the case in 1958. In September 1958 the visitor told her she was pregnant with a fair boy of 7 pounds 3 ounces, to be called Matthew, who would lead men at fourteen. The People printed the prophecy before the birth; Matthew arrived on 2 June 1959 weighing about 7 pounds 4 ounces. Her husband Ronald was the father, she said, but the child belonged spiritually to Venus. By July 1960 the Empire News found the 'Venus Baby' entirely normal.",
    source: "Alien Archivist - Cynthia Appleton's 'Venus Baby' (https://alienarchivist.substack.com/p/cynthia-appleton) / The People, 12 Jan 1958, 10 May 1959, 14 Jun 1959 / Flying Saucer Review, Mar-Apr 1958 / Empire News, 17 Jul 1960 / Andy Roberts, 'The Space Baby,' Fortean Times 191 (2004) / Jenny Randles, IUR, Jul-Aug 1988",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/10d75c0e-6211-488a-8647-923a66c30a3f_331x554.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/efd9047f-b893-4ff3-acd2-0e75d5e59a4b_1200x557.avif", "https://substack-post-media.s3.amazonaws.com/public/images/f1ad2af9-0292-4bc9-99aa-49e37a11b9f5_1200x1045.avif"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/cynthia-appleton"
  },
  {
    id: "alien-sighting-higlio-hagua-1897",
    name: "Higlio Hagua and the Scientists from Jupiter - Dubuque, Iowa",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: -90.6460, lat: 42.4700 },
    date: 1897,
    displayDate: "12 Apr 1897",
    description: "[NEWSPAPER STORY] During the 1896-1897 airship wave, the Dubuque Times of 14 April 1897 reported that J. H. Shields, Charley Wales and a Professor Welsh had seen a brilliant white light come down on Horseshoe Bluff, four miles south of Dubuque, two nights before. They found a V-shaped aluminium airship crewed by five red-skinned, white-bearded beings about seven feet tall, and were invited aboard. Their host, Higlio Hagua, said they were scientists from Jupiter, that he had once presided over an Oxford college for twenty-two years, and that the dead of Earth go on to Jupiter and then Saturn. Jupiter, he added, has eight suns. The Archivist identifies the witnesses as a former state senator, a hotelier and a school principal; the airship press of 1897 rarely needed a straight face.",
    source: "Alien Archivist - Higlio Hagua and the Five Scientists from Jupiter (https://alienarchivist.substack.com/p/higlio-hagua) / Dubuque Times, 14 Apr 1897 (as cited by Robert G. Neeley Jr., The Airship Chronicle, p. 101) / History of Dubuque County, Iowa (1880, 1911)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/d4cd24d8-725e-422d-8222-5dfdf441ec94_400x626.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/801a9d25-12ae-4f3e-a7df-52fd1f5fe493_1378x684.png", "https://substack-post-media.s3.amazonaws.com/public/images/d5cbba2d-d12c-492b-92fd-16ba692a4e7b_1670x942.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/higlio-hagua"
  },
  {
    id: "alien-sighting-leprechaun-alien-lake-tahoe-2008",
    name: "Lloyd Deneau's 'Leprechaun-Alien' Photograph - Lake Tahoe, Nevada",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Cryptid Sightings"],
    type: "Point",
    coordinates: { lng: -119.9450, lat: 39.0900 },
    date: 2008,
    displayDate: "2008",
    description: "[UNVERIFIED PHOTO] Lloyd Deneau, a 41-year-old Florida man on holiday at Lake Tahoe in 2008, stopped to photograph some trees and found, only after downloading the picture, a small reddish-brown figure stepping out of the woodland. He said nobody had been there, that the image was unaltered, and that, with his military background, he did not really believe in aliens but could not explain it. His children called it the 'Leprechaun-Alien.' The Sun ran the photograph on 5 August 2008, estimating the figure at under three feet and comparing it to an elf, a leprechaun, an alien or a young Bigfoot, and Fox News repeated the story the same day. No date or exact spot was given for the photograph. A blurred figure in a wood will take whatever name the viewer brings to it.",
    source: "Alien Archivist - Lloyd Deneau's 'Leprechaun-Alien' Photograph (https://alienarchivist.substack.com/p/leprechaun-alien) / The Sun, 'Leprechaun-alien snapped', 5 Aug 2008 / Fox News, 5 Aug 2008",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/2a56d50e-4998-4ee5-85fa-cd4f54d4d393_280x390.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/leprechaun-alien"
  },
  {
    id: "alien-sighting-williamson-salted-apples-1952",
    name: "George Hunt Williamson's 'Salted Apples' and the Hunrath-Wilkinson Disappearance - Gardena, California",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "The Occult", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: -118.3090, lat: 33.8883 },
    date: 1952,
    displayDate: "1952-1958",
    description: "From August 1952 George Hunt Williamson and the Baileys worked Ouija boards, automatic writing and a ham radio in Prescott and Winslow, Arizona, taking messages from 'Regga' of Mars and others. At Adamski's Palomar Gardens Williamson met Karl Hunrath and Jerrold Baker; by 1953 they and Wilbur Wilkinson believed themselves 'Wanderers', alien souls in human bodies named Mark III, Markon, Firkon and Ramu, and Frank Scully noted their term 'salted apples' for the spacemen's earthly contacts. On 11 November 1953 Hunrath and Wilkinson flew a rented plane out of Gardena Airport with three hours' fuel to meet a saucer and were never found. In 1955 Adamski's new book introduced a Martian Firkon and a Saturnian Ramu. A Pittsburgh pastor told Scully the voices were spirits, and Baker, recanting, called himself 'the fallen angel': the most honest readings the affair produced.",
    source: "Alien Archivist - George Hunt Williamson and the Reincarnated Extraterrestrials (https://alienarchivist.substack.com/p/salted-apples) / Frank Scully Papers, American Heritage Center, University of Wyoming / Williamson & Bailey, The Saucers Speak! (1954) / Los Angeles Mirror, 18 Nov 1953 / James W. Moseley, Saucer News, Apr-May and Jun-Jul 1958 / Williamson, Other Tongues-Other Flesh (1957)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/f3c3077e-abb4-4f13-9167-be0cfd825085_533x919.png", "https://substack-post-media.s3.amazonaws.com/public/images/673974a9-caf9-4f50-91da-4bbe7355550a_2048x1395.webp", "https://substack-post-media.s3.amazonaws.com/public/images/04f7ae3a-d725-4344-997d-1ad3c6a4c3bc_855x1411.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/salted-apples"
  },
  {
    id: "alien-sighting-electra-barclay-inkra-1977",
    name: "Electra Barclay and 'Inkra' of Planet Sefkia - Athens, Greece",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "The Occult"],
    type: "Point",
    coordinates: { lng: 23.7275, lat: 37.9838 },
    date: 1977,
    displayDate: "1977-1981",
    description: "Around 1977, at about fifteen, Electra Barclay of Athens began having weekly episodes: she clutched her head in apparent pain, slipped into trance and spoke an unknown language, remembering nothing afterwards. Exorcists and psychiatrists were consulted without result. Parapsychologist George Vouloukos held Monday sessions at his home and said the second personality wrote a script like Maya glyphs and named herself Inkra, a woman from the planet Sefkia who had lived in Atlantis before its destruction around 9000 B.C. Inkra drew spacecraft and said other worlds were trying to save a humanity obsessed with money and sex. EEG tests at King Paul Hospital reportedly showed changed brainwaves and heart rate. Gynaika published the photographs in April 1980; The Globe followed in 1981. Vouloukos himself allowed that another spirit might be speaking, which is where Scripture would begin.",
    source: "Alien Archivist - Electra Barclay, the Woman Possessed by Inkra from Planet Sefkia (https://alienarchivist.substack.com/p/electra-barclay) / Olga Batis, Gynaika (Athens), 23 Apr 1980, via Library of the Hellenic Parliament / Pursuit, Vol. 14, First Quarter 1981 / Lee Stokes, The Globe, 18 Aug 1981",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/5bf7d62e-44fd-44f8-ab24-86cb4b482f06_551x893.png", "https://substack-post-media.s3.amazonaws.com/public/images/602d4037-a640-468c-a6e7-79184982f270_566x732.png", "https://substack-post-media.s3.amazonaws.com/public/images/0d5bb4a9-87d8-4ee4-8684-575182764706_817x1051.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/electra-barclay"
  },
  {
    id: "alien-sighting-jeffrey-lash-2015",
    name: "Jeffrey Alan Lash, the 'Alien Hybrid' Agent - Pacific Palisades, California",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies"],
    type: "Point",
    coordinates: { lng: -118.5265, lat: 34.0481 },
    date: 2015,
    displayDate: "Jul 2015",
    description: "Jeffrey Alan Lash, 60, lived in Pacific Palisades with his fiancée Catherine Nebron, and told the women around him he was part human, part extraterrestrial, and a secret operative ranking 'above the CIA'. Around 4 July 2015 he overheated in a vehicle outside a Santa Monica supermarket and died after refusing hospital care. Nebron and her employee Dawn VadBunker left his body in an SUV and drove to Oregon, expecting government agents to collect it as he had told them; police recovered it on 17 July. Her condominium held over 1,200 firearms, about 6.5 tons of ammunition and $230,000 in cash. Women later said he had drained them of money for decades. As with Scott Caruthers, the hybrid story worked less as a belief than as a means of control.",
    source: "Alien Archivist - Jeffrey Alan Lash, the Alleged Human-Alien Hybrid and Secret Government Agent (https://alienarchivist.substack.com/p/jeffrey-lash) / Associated Press, 22 Jul 2015 / New York Daily News, 23 Jul 2015 / Palisadian-Post, 30 Jul and 26 Aug 2015 / Jack Brewer, The UFO Trail, 2015-2016",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/98fb2e0c-65c4-48af-b3e5-c69c20cf4d4f_304x400.png", "https://substack-post-media.s3.amazonaws.com/public/images/e1fb2bfb-f03c-4190-a207-89efa2aaae86_1024x768.webp", "https://substack-post-media.s3.amazonaws.com/public/images/e2d6db23-58b5-4907-84bb-1e715e28c39d_867x901.webp"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/jeffrey-lash"
  },
  {
    id: "alien-sighting-lee-munsick-martian-1959",
    name: "Lee R. Munsick's 'Martian' Photograph - Morristown, New Jersey",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -74.4815, lat: 40.7968 },
    date: 1959,
    displayDate: "11 May 1959",
    description: "[UNVERIFIED PHOTO] Lee R. Munsick of Morristown, New Jersey, co-founded the North Jersey UFO Group, edited its newsletter and had a name as a sober researcher. On 11 May 1959 he wrote to New York researcher Michael G. Mann enclosing 'a picture I took on my recent trip to Mars of a real live Martian', adding that he had a Venusian too. The print shows a small pale figure with one round eye and spindly limbs. The letter belonged to a quarrel over Donald Keyhoe's The Flying Saucer Conspiracy, and Munsick later protested that Mann had published private correspondence. Saucer News put Mann holding the photo on its March 1961 cover under 'Is Lee Munsick a Contactee?' The original print and the Venusian are lost. It reads as a joke at the contactees' expense that outlived its context.",
    source: "Alien Archivist - Lee R. Munsick's Martian Photograph (https://alienarchivist.substack.com/p/lee-munsick) / Saucer News, Vol. 8 No. 1, March 1961 (cover) / Lee R. Munsick, 'Who Is Fooled by Michael Mann?', Saucer News, June 1960",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/9fd7700b-1d52-4ae7-bfeb-1dd33104c319_1113x1182.png", "https://substack-post-media.s3.amazonaws.com/public/images/f5aaa6f4-266e-437f-9865-e69d29fc8493_3087x1747.png", "https://substack-post-media.s3.amazonaws.com/public/images/c8458da7-7d88-40c3-853b-77bca75e926b_588x997.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/lee-munsick"
  },
  {
    id: "alien-sighting-kamensk-snow-alien-2011",
    name: "The 'Russian Snow Alien' Video - Kamensk, Buryatia, Russia",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: 106.5833, lat: 51.9833 },
    date: 2011,
    displayDate: "14 Apr 2011",
    description: "[HOAX - CONFESSED] On 14 April 2011 a YouTube user called SashafromBaikal posted footage of a small, big-headed humanoid body lying half-buried in snow in the forest outside Kamensk, Kabansky District, Buryatia, captioned as a UFO find by 'some guys'. Within days police traced the uploader and seized the figure, and Russian outlets reported it was dough wrapped in chicken skin. Early reports named Timur Khilaev and Kirill Vlasov; later television coverage identified Ivan Baturin and Artem Fedotov-Khilaev, who admitted the fake, showed the plasticine head and dough body, and took reporters back to the spot. District police chief Sergey Zvezdin found no crime. The clip still circulates without its ending, which is the usual fate of a confessed hoax.",
    source: "Alien Archivist - Ivan Baturin and Artem Fedotov-Khilaev's 'Russia Snow Alien' Video (https://alienarchivist.substack.com/p/russia-snow-2011) / NEWSru, 19 Apr 2011 / Novaya Buryatia, 19 Apr 2011 / 5 Kanal, 20 Apr 2011 / UFO-COM, 26 Apr 2011",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/fa8edd32-335f-42e3-8a01-3d74ff601c86_480x640.png", "https://substack-post-media.s3.amazonaws.com/public/images/ed1c50c4-6287-4156-bb48-fae02a7b74ad_640x480.png", "https://substack-post-media.s3.amazonaws.com/public/images/eba5356e-9e4b-4f53-b8c1-08116d00a5b8_634x408.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/russia-snow-2011"
  },
  {
    id: "alien-sighting-senor-x-el-vellon-1978",
    name: "'Señor X' and the El Vellón UFO Base - Pedrezuela Reservoir, Spain",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -3.5960, lat: 40.7570 },
    date: 1978,
    displayDate: "Nov 1978",
    description: "[NEWSPAPER STORY] In November 1978 an unnamed man calling himself 'Señor X' contacted Radio Intercontinental in Madrid, claiming he was not human and that an extraterrestrial base lay under the El Vellón reservoir (today the Pedrezuela reservoir), north of the city. Interviewed for Pueblo on 11 November by Pablo Torres, with the station's Rafael Herrera, he was photographed from behind by Ángel Molleda. He said Spain held 152 underwater alien bases, talked of time travel, and called the coming end of the world good news. He promised to name the exact spot the next day, and divers from three clubs, with the Canal de Isabel II water authority, searched the reservoir before a crowd later put at 3,000. Compasses reportedly misbehaved. Nothing was found, and Señor X kept his face and his name.",
    source: "Alien Archivist - The 'Señor X' Photograph (https://alienarchivist.substack.com/p/senor-x) / Pueblo (Madrid), 11 Nov 1978, p. 20, photograph by Ángel Molleda / Patricia García, Qué.es, July 2011 / El Mundo M2, 22 Jul 2011 (David Benito)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/c1496e98-b44c-4007-8042-239311867c23_524x697.png", "https://substack-post-media.s3.amazonaws.com/public/images/161c1446-d1cd-42b5-8282-b6e571f95af3_1096x760.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/senor-x"
  },
  {
    id: "alien-sighting-debhanom-muangman-1994",
    name: "Dr. Debhanom Muangman's UFO & Alien Photographs - Khao Kala, Nakhon Sawan, Thailand",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings", "The Occult"],
    type: "Point",
    coordinates: { lng: 100.2833, lat: 15.5667 },
    date: 1994,
    displayDate: "1994-2005",
    description: "[UNVERIFIED PHOTOS] Dr. Debhanom Muangman, a retired dean of public health at Mahidol University, took up meditation in 1992 to reach UFO occupants and credited a being he called Parasital with the craft that followed. From a gold object photographed near the Bridge over the River Kwai on 5 June 1994 he logged lights and discs that appeared 'as arranged' across Thailand, repeatedly at Khao Kala in Nakhon Sawan, where video from 11 April 1998 showed a five-lit disc landing in a cane field and a circled figure walking beside it. He later supplied photos of a 70 cm, red-eyed 'Grey' said to be from a Sai Yok cave in April 2004. One image in his collection was a 2003 Weekly World News picture. Beings who arrive on cue after meditation are an old pattern, older than the flying saucer.",
    source: "Alien Archivist - Dr. Debhanom Muangman's UFO & Alien Photographs, the Sai Yok Cave Grey & Khao Kala Humanoid (https://alienarchivist.substack.com/p/debhanom-muangman) / MGR Online (Manager Science), Sai Yok \"Grey\", 13 Sep 2005 / Pete Blog and Khao Kala archive / Kapook profile",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/5bf19630-ddff-4fee-a76c-9bf6f08a412b_400x268.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/e1a4f30f-d706-459a-a651-fdc819ed7aa8_400x439.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/da9b5eed-beef-4eea-afe7-cc6168c56c4d_405x359.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/debhanom-muangman"
  },
  {
    id: "alien-sighting-woman-from-mars-1905",
    name: "Anna Wilson Barnard, 'The Woman from Mars' - Kennett Square, Pennsylvania",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -75.7116, lat: 39.8468 },
    date: 1905,
    displayDate: "Dec 1905",
    description: "In December 1905 an advertisement in the New Thought magazine The Nautilus offered 'O, Mournful Rose! A Song from Mars', whose message would 'remain to bless', for 20 cents in silver, from 'THE WOMAN FROM MARS', P.O. Drawer W, Kennett Square, Pennsylvania. The Archivist traced her through copyright and census records: Anna Wilson Barnard (1839-1914), a former Philadelphia teacher who had written on Froebel's kindergarten method for The Ladies' Home Journal in 1887-1889. She had registered the song in 1902, with music credited to the organist Willard Groom, and in 1910 was living at 211 South Union Street, Kennett Square, with her sister and the sculptor William Marshall Swayne. She died there, unmarried, in August 1914. She is the earliest known woman to adopt a Martian identity, half a century before the saucer contactees made it a genre.",
    source: "Alien Archivist - Anna Wilson Barnard, The Woman from Mars (https://alienarchivist.substack.com/p/the-woman-from-mars) / The Nautilus Vol. 8 No. 2, December 1905, p. 3 / US Copyright Office registrations C 29876-C 29884 and A 25188 (1902) / US Federal Census, Kennett Square, 1910 / Chester County History Center CDV72-74",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/9149fb8e-5aff-44b5-b1cd-6d62f2a8c82d_387x619.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/2061401b-c291-464c-989e-c801ea2666ca_904x703.png", "https://substack-post-media.s3.amazonaws.com/public/images/c488b508-d6c1-48dd-b504-3d40eeeb15d7_425x640.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/the-woman-from-mars"
  },
  {
    id: "alien-sighting-steven-greer-ce5-2009",
    name: "Steven Greer's CE-5 Alien Photographs - Joshua Tree National Park, California",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings", "The Occult"],
    type: "Point",
    coordinates: { lng: -115.9010, lat: 33.8734 },
    date: 2009,
    displayDate: "17 Nov 2009-May 2017",
    description: "[UNVERIFIED PHOTOS] Steven Greer, the physician who founded CSETI in 1990 and later the Disclosure Project, devised the CE-5 protocols for human-initiated contact with extraterrestrials, and his field groups have produced a small gallery of entity photographs. On 17 November 2009 at Joshua Tree National Park, CSETI member Raven Nabulsi photographed a figure beside the group's chairs; only later did Greer name it 'Bijou', an ambassador from the Andromeda Galaxy. Emery Smith's 'Light Being' followed at Boca Grande, Florida, in February 2010, then an unattributed 'Mt. Shasta Being' in 2011. In May 2017 near Oracle, Arizona, screenwriter David Marconi photographed 'The Healer', large-headed, beaked and feathered, beside an older man who Greer says woke next morning with his hearing restored. Beings that come when summoned and offer healing are an old pattern, and an old warning.",
    source: "Alien Archivist - Steven Greer's CE-5 Alien Photographs: Bijou, the Light Being, the Mt. Shasta Being & the Healer (https://alienarchivist.substack.com/p/steven-greer) / CSETI, Joshua Tree contact event, 17 Nov 2009 / CE5 Podcast, Raven Nabulsi / Steven Greer interview, The Healer",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/037b0e4b-e7ad-4cb4-b956-39ed54e1142f_2848x2136.png", "https://substack-post-media.s3.amazonaws.com/public/images/8080bc05-6948-4aea-a231-599566eb4b72_854x480.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/45078c47-739c-4178-92c6-994473662b6d_980x1728.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/steven-greer"
  },
  {
    id: "alien-sighting-coronel-pringles-humanoid-2023",
    name: "The Coronel Pringles Humanoid Photograph - Coronel Pringles, Buenos Aires, Argentina",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Cryptid Sightings"],
    type: "Point",
    coordinates: { lng: -61.5000, lat: -38.3800 },
    date: 2023,
    displayDate: "28 Mar 2023",
    description: "[UNVERIFIED PHOTO] Between 11 p.m. and midnight on 28 March 2023, under a yellow storm alert and in heavy rain, rural workers at a farm between El Divisorio and Lartigau, Coronel Pringles, saw a figure come toward them through the downpour. It stopped in front of them, stood long enough to be photographed, and left. The photo shows a small, pale, upright humanoid shape alone in the dark. The farm's puestero told them it turned up 'cada tanto', every so often. The unnamed workers gave the story to Radio Disco; El Orden reprinted it and En Linea Noticias ran the picture on 30 March. No dates, photographs or witnesses from the earlier visits were ever published. A pale figure in a night storm is the kind of picture that needs a second one, and none has come.",
    source: "Alien Archivist - The Coronel Pringles Humanoid Photograph (https://alienarchivist.substack.com/p/coronel-pringles-humanoid) / En Linea Noticias, \"Una 'extrana silueta' sorprendio a trabajadores rurales\", 30 Mar 2023 / Radio Disco / El Orden de Pringles, 28 Mar 2023 / InfoSudoeste, 29 Mar 2023",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/78f7028b-df01-4473-b6db-aa21248498fc_551x382.webp", "https://substack-post-media.s3.amazonaws.com/public/images/ae00f3a5-ba24-4153-aba6-1994158051e8_655x781.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/coronel-pringles-humanoid"
  },
  {
    id: "alien-sighting-sproatley-reptilian-window-1994",
    name: "The 'Reptilian at the Window' Photograph - Sproatley, East Yorkshire",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: -0.1925, lat: 53.7917 },
    date: 1994,
    displayDate: "1994",
    description: "[UNVERIFIED PHOTO] In 1994 Muriel Rowbottom, 68, and her daughter Sandra Walton, 38, were staying at a remote bungalow on a small farm in Sproatley, a Holderness village near Hull, when several large orange spheres hovered over the roof. Outside, a huge white sphere appeared, the sky changed colour and house alarms sounded. Back indoors, Walton photographed through a window and caught a large face-like shape beyond the glass. The women later reported deep depressions in the grass, a hi-fi turning its own volume up, and a fire that damaged the property. The Hull Daily Mail ran the picture on 21 December 1994 under 'Mystery face at the window', saying prints had gone to a US photo-analysis laboratory, with a follow-up in January 1995. The face is there if you want it to be.",
    source: "Alien Archivist - Muriel Rowbottom & Sandra Walton's Reptilian at the Window Photograph (https://alienarchivist.substack.com/p/reptilian-at-the-window) / Hull Daily Mail, \"Mystery face at the window: Experts study 'aliens' pictures\", 21 Dec 1994, follow-up 21 Jan 1995 (BEAMS archive) / Neil Chadwick, The Hull Story, June 2025",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/e29df6bc-f03f-4660-98a1-edb1790fe6c0_612x671.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/166717e3-47a9-4742-a80c-f17ebaa197ef_612x671.png", "https://substack-post-media.s3.amazonaws.com/public/images/8b910ff3-cc4c-4979-a0bc-7492e468b8a9_1243x933.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/reptilian-at-the-window"
  },
  {
    id: "alien-sighting-robert-j-burns-1899",
    name: "Robert J. Burns, the Original 'Man from Venus' - Pueblo, Colorado",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Religion", "The Occult"],
    type: "Point",
    coordinates: { lng: -104.6091, lat: 38.2544 },
    date: 1899,
    displayDate: "1899-1908",
    description: "Robert J. Burns was a Pueblo, Colorado publisher who called himself 'The Man from Venus' from 1899 and claimed to be the only Venusian Mental Intermediary of the Harmonial Hierarchy on Earth. Between August 1899 and April 1900 he issued six numbers of The Psycho-Harmonic Scientist, a journal of 'Pure Uniism'. Thomas J. Shelton of the Denver magazine Christian mocked him in 1900; Burns replied from Denver in 1902, dating his letter by his own age, 33, the years since Venus had sent him as a missionary. In 1908 he wrote that Jesus was an architect from Jupiter whom Burns himself, on Venus, had petitioned to visit Earth. An Irish-born newspaper editor of that name in the 1900 Pueblo census is the likeliest trace of him; no photograph has been found. What he preached was, quite literally, another Jesus.",
    source: "Alien Archivist - Robert J. Burns, the Original 'Man from Venus' (https://alienarchivist.substack.com/p/robert-j-burns) / Thomas J. Shelton, 'The Man from Venus', Christian (Jan 1900) / Robert J. Burns, 'Who Was Jesus Christ?', Historic Magazine and Notes and Queries (1908) / US Census, Pueblo County (1900)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/32c4dcbb-eee8-49f3-b0c7-be2226e08792_730x235.png", "https://substack-post-media.s3.amazonaws.com/public/images/11ae1fc6-1633-495c-a7fb-fad69fed40be_1280x1877.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/robert-j-burns"
  },
  {
    id: "alien-sighting-anne-pajuluoma-1975",
    name: "Anne Pajuluoma, the Star-Person From Sirius C - Kristiinankaupunki, Finland",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Alien Abductions"],
    type: "Point",
    coordinates: { lng: 21.3763, lat: 62.2744 },
    date: 1975,
    displayDate: "1975-2013",
    description: "Anneli Kaarina Pajuluoma (1948-2013) was a Finnish contactee who said her true home was Sirius C. Her 1975 book Tyttö Siriuksella (Girl on Sirius) described 'soul-body' journeys there guided by a being named Xajo; Tähtimatkaaja (1997) added conversations with its people. She said that after an ultrasound had shown her baby, doctors at a Helsinki hospital found her womb empty at the scheduled Caesarean: extraterrestrials, she believed, had taken the child, Mira, to an artificial womb on Sirius C. From 1999 the artist Veli Granö photographed and filmed her and her partner Jarmo Ylänen, producing Star Dweller (2000) and the documentary Meet You in Finland Angel (2003). He photographed her last in Kristiinankaupunki, months before her death. Granö never set out to prove or disprove her; his work reads as a portrait of loss given a cosmic address.",
    source: "Alien Archivist - Anne Pajuluoma, The Star-Person From Sirius C (https://alienarchivist.substack.com/p/anne-pajuluoma) / Anne Pajuluoma, Tyttö Siriuksella (1975) and Tähtimatkaaja (1997) / Veli Granö, Meet You in Finland Angel (2003) / Finnish Literature Society, Anne Pajuluoma Archive (SKS KIA)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/05e8a9cb-4a13-4947-b128-db5f73075005_1381x1948.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/1a9dfa26-7c9c-475c-aab2-3df2ef93b3c6_676x540.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/anne-pajuluoma"
  },
  {
    id: "alien-sighting-roger-phillip-graham-1946",
    name: "Roger Phillip Graham, the Alleged Titan, & the Maury Island Debris - Maury Island, Washington",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings", "Government Conspiracies"],
    type: "Point",
    coordinates: { lng: -122.4450, lat: 47.3700 },
    date: 1946,
    displayDate: "1946-1947",
    description: "Roger Phillip Graham (1909-1966), the Spokane-born science fiction writer Rog Phillips, joined Ray Palmer's Shaver Mystery circle in 1945. In Amazing Stories in February 1946 he recalled seeing big-eyed entities at his window when he was two or three, which his mother could not see, and a lasting conviction that he 'was not the child of my professed parents.' Richard Toronto reported that Graham called himself a Titan, one of Shaver's elder races, and threatened to kill Palmer for revealing their secrets; the original account is unverified. In July 1947 Graham tested the Maury Island debris Palmer had received: heavy, black and coal-like, it went white-hot at the edges under a gas flame for fifteen minutes without burning. FBI photographs of the fragments were rescanned in May 2026. A rock that will not burn is still a rock.",
    source: "Alien Archivist - Roger Phillip Graham, The Alleged Titan (https://alienarchivist.substack.com/p/roger-phillip-graham) / Roger P. Graham, 'The Shaver Mystery', Amazing Stories (Feb 1946) / Graham letter to Meade Layne, 26 Jul 1947 / Richard Toronto, War over Lemuria (2013) / FBI File 62-HQ-83894, PURSUE Release 01 (8 May 2026)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/1e6ddf1d-08c2-4719-ac43-c52dac609ace_483x555.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/efe5bc56-fb63-413b-b5aa-053e19683e0d_1285x1621.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/roger-phillip-graham"
  },
  {
    id: "alien-sighting-sernia-1954",
    name: "Sandra Boone's Possible Photograph of Sernia, the Martian - Giant Rock, California",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -116.3878, lat: 34.3335 },
    date: 1954,
    displayDate: "1950s",
    description: "[UNVERIFIED PHOTO] According to William F. Hamilton III, Sandra Boone (1939-2000), daughter of George Van Tassel, met two visitors at Giant Rock as a teenager in the 1950s: Sernia, a woman 'of exquisite beauty' said to come from Mars, and a tall man described as her protector. Boone told Hamilton she had photographed them five times but could no longer find the prints; in 2005 he wrote that he had eventually seen them, without saying where. He also told how Sernia, living in Santa Monica, was struck by a car and slipped out of hospital before blood tests could expose her. In November 2026 Alien Archivist found a torn negative of an unidentified man and woman in Box 6 of Van Tassel's papers at the Huntington Library. It may be them, or any two visitors to a desert airport.",
    source: "Alien Archivist - Sandra Boone's [Possible] Photograph of Sernia, the Martian (https://alienarchivist.substack.com/p/sernia) / William F. Hamilton III, Martians Among Us (11 May 2005) / The Huntington Library, McKinney Collection of George W. Van Tassel Papers, Box 6",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/3a21954e-f024-48ab-8dfe-5004be629b0c_945x1279.jpeg", "https://substack-post-media.s3.amazonaws.com/public/images/f139ce8a-17ac-4b7a-8181-a0fa147bcef2_515x962.png", "https://substack-post-media.s3.amazonaws.com/public/images/46c40268-bc02-439c-bfb4-7d96e5192aad_1187x1198.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/sernia"
  },
  {
    id: "alien-sighting-monte-bondone-1978",
    name: "Giorgio's Monte Bondone Humanoid Photograph - Viote, Trentino, Italy",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: 11.0440, lat: 46.0150 },
    date: 1978,
    displayDate: "18 Sep 1978",
    description: "[UNVERIFIED PHOTO] On 18 September 1978, driving home to Mattarello after a funeral at Garniga Vecchia, a 35-year-old civil servant known only as Giorgio saw an asbestos-colored glow in the woods near Viote on Monte Bondone. He took his Yashica into the trees, heard a metallic ticking, and found a stocky humanoid about 1.5 meters tall behind a tree five meters away: pointed, donkey-like ears, a spiral tube from the mouth, large almond eyes that seemed to give off light, gloves like a motorcyclist's. He shot twice before it hopped away; the film ran out. Farther on he found a warm circle of flattened, withered grass three meters wide. Lorenzo Fratton investigated, but only one print survived, and Alessandro Cortellazzi published the analysis in 1988. One blurred frame and a lost negative are the usual inheritance.",
    source: "Alien Archivist - Giorgio's Monte Bondone Humanoid Photograph (https://alienarchivist.substack.com/p/monte-bondone) / Alessandro Cortellazzi, 'Il caso di Monte Bondone', UFO No. 6 (Dec 1988) / CENAP Report No. 170 (Apr 1990)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/a8d1d762-1706-4bfe-8df5-f06ff6ece672_1290x882.png", "https://substack-post-media.s3.amazonaws.com/public/images/b53b4d7b-fe95-4945-a523-362c8ab5db1a_1290x882.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/monte-bondone"
  },
  {
    id: "alien-sighting-j-rod-2014",
    name: "The Alleged J-Rod Photograph & J-Rod Lore - S-4, Nevada",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "Government Conspiracies"],
    type: "Point",
    coordinates: { lng: -115.8330, lat: 37.1050 },
    date: 2014,
    displayDate: "29 Jan 2014",
    description: "[UNVERIFIED PHOTO] J-Rod is the name given to a Grey-type entity said to have been kept at S-4, near Area 51. Engineer Bill Uhouse said J-Rod advised a classified flight-simulator program built around recovered technology, and sketched it as it appeared at a 1970s meeting attended by Edward Teller. Microbiologist Dan Burisch (Dan Crain) said he took samples from J-Rod inside a 'Clean Sphere' in 1994-1995; first briefed that it came from Zeta Reticuli, he later called it a descendant of time-traveling future humans. On 29 January 2014 a post on The Unknown Moment presented a degraded black-and-white photograph as 'the first alien photo ever revealed', supposedly scanned from an early 1980s print, with no provenance. Burisch inscribed his sketch 'a new heaven, a new earth', borrowing scripture for a being whose origin changed with each telling.",
    source: "Alien Archivist - The Alleged J-Rod Photograph & J-Rod Lore (https://alienarchivist.substack.com/p/j-rod) / The Unknown Moment, 'His Name Was J-Rod' (29 Jan 2014) / Coast to Coast AM, 'The Strange Story of J-Rod' (11 Feb 2006) / Dan Burisch Archive, J-Rod FAQ",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/8a37bfd0-a6ec-4dd4-ac2c-66fac3aaed2f_438x584.png", "https://substack-post-media.s3.amazonaws.com/public/images/91d60acc-21df-4be9-b5de-94e5642e1871_871x829.png", "https://substack-post-media.s3.amazonaws.com/public/images/6a914df2-02c1-4ab5-96aa-bcc730564dfd_883x834.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/j-rod"
  },
  {
    id: "alien-sighting-wc-hall-queensland-1953",
    name: "W. C. Hall's UFO Over a Flock of Sheep - North Queensland, Australia",
    category: "Alien Sightings",
    categories: ["Alien Sightings", "UFOs - Sightings"],
    type: "Point",
    coordinates: { lng: 145.5000, lat: -20.5000 },
    date: 1953,
    displayDate: "Oct 1953 or 1954",
    description: "[UNVERIFIED PHOTO] W. C. Hall, who ran a 15,000-acre sheep and cattle property in North Queensland, told Sir! magazine in February 1955 that one October afternoon in 1953 or 1954 he watched six white elliptical craft, each about 30 feet tall and shaped like petrol tanks, land in a pasture. About twelve human-looking men in uniforms like American paratroopers' hurried back up ladders into them as he approached. Colored fumes from the hovering craft paralyzed him; he blacked out with visions of his land grown lush, woke beside his unconscious horse, and later reported matted grass, fast-breeding stock, five-legged cattle and unusually thick wool. The British Flying Saucer Bureau pointed out that the published photograph showed one bell-shaped object over sunlit sheep, not six craft on an overcast day. The picture contradicts the story it was printed to illustrate.",
    source: "Alien Archivist - W. C. Hall's UFO Over a Flock of Sheep Photograph & Encounter (https://alienarchivist.substack.com/p/wc-hall) / 'Flying Saucers on My Ranch', Sir! (Feb 1955) / Flying Saucer News No. 8 (Spring 1955) / Keith Basterfield, 'Cold Case Investigation: North Queensland Entity Case' (2013)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/491beb5d-1eec-4a53-a3bf-75b7ccf0ebef_532x395.png", "https://substack-post-media.s3.amazonaws.com/public/images/45a4bd41-2c7f-4efc-b586-88c7efac4989_614x813.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/wc-hall"
  },
  {
    id: "alien-sighting-brian-plonka-man-from-venus-1991",
    name: "Brian Plonka's 'Man from Venus' Photograph - U.S. Route 1, Southern Maine",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -70.4720, lat: 43.4870 },
    date: 1991,
    displayDate: "July 1991",
    description: "In July 1991, newly hired at the Journal-Tribune of Biddeford, Maine, photographer Brian Plonka was 'cruising for a feature' along U.S. Route 1 when he stopped for a transient Black man pushing a shopping cart of cans, rocks, clothes and shoes. The man, in a gray jumpsuit and cut-out blue boat shoes, smoked and would not meet his eye. Asked his name, he said nothing; asked where he was from, he answered softly, 'I'm from the planet Venus.' When Plonka came back the next day he was gone. The portrait, The Man From Venus, took third place among Picture-Stories singles in the 1992 Pictures of the Year competition, and Plonka retold the encounter to Alien Archivist in November 2026. Of all the Venusians on file, he is the only one who never asked anyone to believe him.",
    source: "Alien Archivist - Brian Plonka's 'Man from Venus' Photograph (https://alienarchivist.substack.com/p/brian-plonka) / Brian Plonka, interview with Alien Archivist (19 Nov 2026) / Pictures of the Year International, The Man From Venus, Item #20540 (1992)",
    images: ["https://substack-post-media.s3.amazonaws.com/public/images/a3fb4b82-fe34-47ca-a762-2f7b4a8949b4_1500x2425.jpeg"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/brian-plonka"
  },
  {
    id: "alien-sighting-caso-alamo-2002",
    name: "Cisneros & Cárdenas' Grey Alien Photographs (Caso Álamo) - Nuevo León, Mexico",
    category: "Alien Sightings",
    type: "Point",
    coordinates: { lng: -100.3161, lat: 25.6866 },
    date: 2002,
    displayDate: "29 Sep 2002",
    description: "[UNVERIFIED PHOTOS] In September 2002 a series of night photographs was reportedly taken at Rancho El Álamo in Nuevo León, Mexico, showing a small Grey-like humanoid standing in a field. The men connected with them were named as Iván Yeraldo Cisneros and Fernando Cárdenas, and the case became known as the Caso Álamo. Jaime Maussan presented three clips under the caption 'ÁLAMO, MONTERREY, 29 DE SEP. 2002': the original images, enlargements of the figure, and photographs with one of the witnesses in the foreground. In 2018 Luis Miguel Barrera published an article on video analyses of the case which, by its title, Maussan had tried to hide. Little else about the camera, the ranch or the men has surfaced. A case whose most talked-about document is the analysis its presenter allegedly buried is not one to take on trust.",
    source: "Alien Archivist - Iván Cisneros & Fernando Cárdenas' Grey Alien Photographs, Caso Álamo (https://alienarchivist.substack.com/p/caso-alamo) / Luis Miguel Barrera, 'Los Análisis en Video del Caso Álamo que trató de ocultar Jaime Maussan' (11 Nov 2018) / Jaime Maussan presentation footage (2002)",
    images: ["https://www.youtube.com/watch?v=gXiz5bbzac0", "https://substack-post-media.s3.amazonaws.com/public/images/ce8a5bf9-580b-468f-b9fd-87bccd672576_2733x2104.png", "https://substack-post-media.s3.amazonaws.com/public/images/635cf792-91c5-445c-b97e-bf5248496d55_2737x2095.png"],
    submitterName: "Alien Archivist",
    submitterLink: "https://alienarchivist.substack.com/p/caso-alamo"
  }
];
