export interface OldWorldStructureCase {
  id: string;
  name: string;
  category: 'Old World Structures';
  categories?: string[];
  type: 'Point';
  coordinates: {
    lng: number;
    lat: number;
  };
  date: number | null;
  displayDate: string;
  description: string;
  source: string;
  images: string[];
  submitterName?: string;
  socialLink?: string;
}

export const OLD_WORLD_STRUCTURES_DATA: OldWorldStructureCase[] = [

  {
    "id": "structure-neuschwanstein",
    "name": "Neuschwanstein Castle - Schwangau, Germany",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 10.7498,
      "lat": 47.5576
    },
    "date": 1869,
    "displayDate": "1869 CE",
    "description": "Commissioned by King Ludwig II of Bavaria as a personal retreat and homage to Richard Wagner, Neuschwanstein is a 19th-century Romanesque Revival palace set high above the village of Hohenschwangau. Featuring fairytale turrets, soaring towers, and opulent interior frescoes, it remains one of the world's most iconic romantic castle designs.",
    "source": "Bavarian Administration of State-Owned Palaces",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Schloss_Neuschwanstein_2013.jpg/500px-Schloss_Neuschwanstein_2013.jpg"]
  },
  {
    "id": "structure-edinburgh-castle",
    "name": "Edinburgh Castle - Edinburgh, Scotland",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -3.1999,
      "lat": 55.9486
    },
    "date": 1100,
    "displayDate": "1100 CE",
    "description": "A historic fortress dominating the skyline of Edinburgh from atop Castle Rock, an extinct volcanic crag. Human occupation on the rock dates back to the Iron Age, and the castle served as a royal residence from the 12th century until 1633. It endured numerous sieges over centuries of Anglo-Scottish conflicts.",
    "source": "Historic Environment Scotland",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/City_of_Edinburgh_-_Edinburgh_Castle_-_20140421004403.jpg/500px-City_of_Edinburgh_-_Edinburgh_Castle_-_20140421004403.jpg"]
  },
  {
    "id": "structure-mont-saint-michel",
    "name": "Mont-Saint-Michel Abbey & Citadel - Normandy, France",
    "category": "Old World Structures",
    "categories": ["Old World Structures", "Religion"],
    "type": "Point",
    "coordinates": {
      "lng": -1.5115,
      "lat": 48.6361
    },
    "date": 966,
    "displayDate": "966 CE",
    "description": "A medieval island commune and fortified Benedictine abbey perched on a rocky islet off the Normandy coast. Surrounded by vast tidal flats with extreme tidal variations, Mont-Saint-Michel withstands sea swells and served as an impregnable defensive citadel during the Hundred Years' War.",
    "source": "Centre des Monuments Nationaux France",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Mont-Saint-Michel_vu_du_ciel.jpg/500px-Mont-Saint-Michel_vu_du_ciel.jpg"]
  },
  {
    "id": "structure-alcazar-segovia",
    "name": "Alcázar of Segovia - Segovia, Spain",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -4.1287,
      "lat": 40.9525
    },
    "date": 1120,
    "displayDate": "1120 CE",
    "description": "Rising atop a rocky crag above the confluence of the Eresma and Clamores rivers, the Alcázar of Segovia is a distinctive vessel-shaped castle with conical turrets. It was a favorite royal residence for the monarchs of Castile and played a key role in Spanish medieval history, including the crowning of Queen Isabella I.",
    "source": "Patronato del Alcázar de Segovia",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Panor%C3%A1mica_Oto%C3%B1o_Alc%C3%A1zar_de_Segovia.jpg/500px-Panor%C3%A1mica_Oto%C3%B1o_Alc%C3%A1zar_de_Segovia.jpg"]
  },
  {
    "id": "structure-himeji-castle",
    "name": "Himeji Castle (White Heron Castle) - Hyogo, Japan",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 134.6939,
      "lat": 34.8394
    },
    "date": 1333,
    "displayDate": "1333 CE",
    "description": "Considered the finest surviving example of prototypical Japanese castle architecture, Himeji Castle comprises a complex network of 83 rooms and defensive keep structures with brilliant white plaster walls resembling a bird taking flight. Built originally in 1333 and expanded by samurai warlords, it survived WWII bombing raids unscathed.",
    "source": "Himeji City Board of Education / UNESCO World Heritage",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Himeji_castle_in_may_2015.jpg/500px-Himeji_castle_in_may_2015.jpg"]
  },
  {
    "id": "structure-prague-castle",
    "name": "Prague Castle - Prague, Czech Republic",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 14.4016,
      "lat": 50.0910
    },
    "date": 870,
    "displayDate": "870 CE",
    "description": "Guinness World Records lists Prague Castle as the largest ancient castle complex in the world, spanning over 70,000 square meters. Founded in the 9th century by Prince Bořivoj, the vast citadel encompasses St. Vitus Cathedral, royal palaces, defensive towers, and centuries of Bohemian architectural styles.",
    "source": "Prague Castle Administration (Správa Pražského hradu)",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Karl%C5%AFv_most_Praha%2C_Star%C3%A9_M%C4%9Bsto_20170810_007.jpg/500px-Karl%C5%AFv_most_Praha%2C_Star%C3%A9_M%C4%9Bsto_20170810_007.jpg"]
  },
  {
    "id": "structure-windsor-castle",
    "name": "Windsor Castle - Berkshire, England",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -0.6044,
      "lat": 51.4839
    },
    "date": 1070,
    "displayDate": "1070 CE",
    "description": "Founded by William the Conqueror following the Norman Invasion of 1066, Windsor Castle is the oldest and largest continually inhabited castle in the world. It has served as an official home for 40 British monarchs across nearly a millennium of royal history.",
    "source": "Royal Collection Trust",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Windsor_Castle_at_Sunset_-_Nov_2006.jpg/500px-Windsor_Castle_at_Sunset_-_Nov_2006.jpg"]
  },
  {
    "id": "structure-castel-del-monte",
    "name": "Castel del Monte - Andria, Apulia, Italy",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 16.2709,
      "lat": 41.0847
    },
    "date": 1240,
    "displayDate": "1240 CE",
    "description": "Built in the 1240s by Holy Roman Emperor Frederick II, Castel del Monte is a unique octagonal castle perched on a hill in Apulia. Renowned for its mathematical precision, sacred geometry, eight octagonal towers, and astronomical alignments, it features no moat or drawbridge and served as a fortress-observatory.",
    "source": "Ministero della Cultura Italia",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Castel_del_Monte_-_Andria.jpg/500px-Castel_del_Monte_-_Andria.jpg"]
  },
  {
    "id": "structure-chambord",
    "name": "Château de Chambord - Loir-et-Cher, France",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 1.5172,
      "lat": 47.6161
    },
    "date": 1519,
    "displayDate": "1519 CE",
    "description": "Constructed by King Francis I as a hunting lodge showcasing French Renaissance grandeur, Chambord features elaborate rooflines with lanterns, chimneys, and towers. Its central architectural masterpiece is a monumental double-helix staircase attributed to Leonardo da Vinci, allowing two people to ascend and descend simultaneously without crossing paths.",
    "source": "Domaine National de Chambord",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Aerial_image_of_Ch%C3%A2teau_de_Chambord_%28view_from_the_southeast%29.jpg/500px-Aerial_image_of_Ch%C3%A2teau_de_Chambord_%28view_from_the_southeast%29.jpg"]
  },
  {
    "id": "structure-krak-des-chevaliers",
    "name": "Krak des Chevaliers - Homs Governorate, Syria",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 36.2944,
      "lat": 34.7569
    },
    "date": 1031,
    "displayDate": "1031 CE",
    "description": "Widely regarded as the premier example of medieval Crusader castle military architecture. Rebuilt by the Knights Hospitaller in the 12th century atop a 650-meter hill commanding the Homs Gap, its massive outer walls, concentric defenses, and subterranean storage halls allowed garrisons to withstand years of siege.",
    "source": "UNESCO World Heritage Centre / Syrian Directorate-General of Antiquities",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/KRAK_DES_CHEVALIERS_-_GAR_-_6-00.jpg/500px-KRAK_DES_CHEVALIERS_-_GAR_-_6-00.jpg"]
  },
  {
    "id": "structure-alhambra",
    "name": "The Alhambra Fortress & Palace - Granada, Spain",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -3.5900,
      "lat": 37.1773
    },
    "date": 1238,
    "displayDate": "1238 CE",
    "description": "Originally built as a small fortress on Roman ruins in 889 CE, the Alhambra was converted into a sprawling palace-citadel complex in the 13th century by Nasrid Emir Mohammed ben Al-Ahmar. Its reddish stone fortification walls enclose exquisite Moorish courtyards, carved stuccoes, and intricate geometric arabesques.",
    "source": "Patronato de la Alhambra y Generalife",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/%22Einer_der_bekanntsten_Aussichtspunkte_Granadas%22._03.jpg/500px-%22Einer_der_bekanntsten_Aussichtspunkte_Granadas%22._03.jpg"]
  },
  {
    "id": "structure-conwy-castle",
    "name": "Conwy Castle - North Wales, UK",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -3.8290,
      "lat": 53.2801
    },
    "date": 1283,
    "displayDate": "1283 CE",
    "description": "Constructed by King Edward I during his conquest of Wales between 1283 and 1289, Conwy Castle is a formidable coastal fortress featuring eight colossal round towers, two fortified barbicans, and an integrated walled town defense system along the River Conwy.",
    "source": "Cadw Welsh Historic Monuments",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Conwy_Castle%2C_water_view1.jpg/500px-Conwy_Castle%2C_water_view1.jpg"]
  },
  {
    "id": "structure-pena-palace",
    "name": "Pena National Palace - Sintra, Portugal",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -9.3906,
      "lat": 38.7876
    },
    "date": 1854,
    "displayDate": "1854 CE",
    "description": "Standing on a high crest in the Sintra Mountains above Lisbon, Pena Palace is a Romanticist castle built upon the ruins of a 15th-century Hieronymite monastery. Featuring vivid yellow and red battlements, Neo-Manueline stone carvings, and drawbridges, it served as a summer residence for the Portuguese royal family.",
    "source": "Parques de Sintra-Monte da Lua",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Sintra_Portugal_Pal%C3%A1cio_da_Pena-01.jpg/500px-Sintra_Portugal_Pal%C3%A1cio_da_Pena-01.jpg"]
  },
  {
    "id": "structure-malbork-castle",
    "name": "Malbork Castle (Castle of the Teutonic Order) - Malbork, Poland",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 19.0284,
      "lat": 54.0397
    },
    "date": 1274,
    "displayDate": "1274 CE",
    "description": "Measuring over 143,000 square meters, Malbork Castle is the largest castle in the world measured by land area. Constructed by the Teutonic Knights, a German Roman Catholic order of crusader knights, this massive red-brick fortified monastery housed thousands of knights and commanded Baltic trade routes along the Nogat River.",
    "source": "Malbork Castle Museum (Muzeum Zamkowe w Malborku)",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Zesp%C3%B3%C5%82_Zamku_Krzy%C5%BCackiego_MALBORK_01.jpg/500px-Zesp%C3%B3%C5%82_Zamku_Krzy%C5%BCackiego_MALBORK_01.jpg"]
  },
  {
    "id": "structure-spis-castle",
    "name": "Spiš Castle - Žehra, Slovakia",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 20.7681,
      "lat": 48.9997
    },
    "date": 1209,
    "displayDate": "1209 CE",
    "description": "One of the largest castle sites in Central Europe, covering more than 41,000 square meters. Standing high above the Spiš countryside, this stone fortress was built in the 12th century on the site of a pre-historic hillfort and successfully repelled the Mongol invasion of Hungary in 1241.",
    "source": "Slovak National Museum - Spiš Museum",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Spi%C5%A1_Castle%2C_Slovakia.jpg/500px-Spi%C5%A1_Castle%2C_Slovakia.jpg"]
  },
  {
    "id": "structure-carcassonne",
    "name": "Cité de Carcassonne - Occitanie, France",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 2.3639,
      "lat": 43.2070
    },
    "date": 1125,
    "displayDate": "1125 CE",
    "description": "A celebrated medieval fortified citadel boasting 3 kilometers of double concentric ramparts and 52 watchtowers. Inhabited since the Gallo-Roman period, Carcassonne was heavily fortified during the Cathar Crusade in the 13th century and restored in the 19th century by Eugène Viollet-le-Duc.",
    "source": "Centre des Monuments Nationaux France",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/1_carcassonne_aerial_2016.jpg/500px-1_carcassonne_aerial_2016.jpg"]
  },
  {
    "id": "structure-corvin-castle",
    "name": "Corvin Castle (Hunyadi Castle) - Hunedoara, Romania",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 22.8883,
      "lat": 45.7494
    },
    "date": 1446,
    "displayDate": "1446 CE",
    "description": "A magnificent Gothic-Renaissance fortress built by John Hunyadi on the site of an earlier fortification along the Zlaști River. Featuring high drawbridges, knight halls, colorful tiled roofs, and a deep courtyard well according to local legend dug by Ottoman prisoners, Vlad the Impaler was reportedly imprisoned here.",
    "source": "Corvin Castle Museum Council",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Hunedoara_castle.jpg/500px-Hunedoara_castle.jpg"]
  },
  {
    "id": "structure-bodiam-castle",
    "name": "Bodiam Castle - East Sussex, England",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 0.5435,
      "lat": 51.0022
    },
    "date": 1385,
    "displayDate": "1385 CE",
    "description": "Built in 1385 by Sir Edward Dalyngrigge, a former knight of Edward III, to defend the surrounding coast against French invasion during the Hundred Years' War. Featuring a dramatic flooded moat, square plan, circular corner towers, and stone portcullis entrances, Bodiam is a classic medieval moated castle.",
    "source": "The National Trust UK",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Bodiam-castle-10My8-1197.jpg/500px-Bodiam-castle-10My8-1197.jpg"]
  },
  {
    "id": "structure-hohenwerfen",
    "name": "Hohenwerfen Castle - Werfen, Austria",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 13.1879,
      "lat": 47.4829
    },
    "date": 1077,
    "displayDate": "1077 CE",
    "description": "Surrounded by the Berchtesgaden Alps and the Tennengebirge mountain range, Hohenwerfen Castle is an 11th-century rock castle perched 155 meters above the Salzach River valley. Built by the Archbishops of Salzburg during the Investiture Controversy, it served as a state prison and fortress stronghold.",
    "source": "Salzburg State Palaces and Castles Administration",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Hohenwerfen_castle.jpg/500px-Hohenwerfen_castle.jpg"]
  },
  {
    "id": "structure-eltz-castle",
    "name": "Eltz Castle (Burg Eltz) - Wierschem, Germany",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 7.3366,
      "lat": 50.2052
    },
    "date": 1157,
    "displayDate": "1157 CE",
    "description": "Nestled deep in the hills above the Moselle River in Rhineland-Palatinate, Burg Eltz is a medieval castle that has remained in the ownership of the same family (the Eltz family) for over 33 generations. Unscathed by war due to clever diplomacy, its eight towers reach up to eight stories high.",
    "source": "Graf von Eltz Castle Trust",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Le_ch%C3%A2teau_d%27Eltz_%28Burg_Eltz%29_en_allemagne_%28cropped%29.jpg/500px-Le_ch%C3%A2teau_d%27Eltz_%28Burg_Eltz%29_en_allemagne_%28cropped%29.jpg"]
  },
  {
    "id": "structure-bojnice-castle",
    "name": "Bojnice Castle - Bojnice, Slovakia",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 18.5776,
      "lat": 48.7797
    },
    "date": 1113,
    "displayDate": "1113 CE",
    "description": "First recorded in 1113 CE in the Zobor Abbey deeds, Bojnice Castle evolved from a wooden fort into a Gothic stone fortress, eventually remodeled in romantic French castle style by Count Ján František Pálfi in the late 19th century. Built over a natural travertine cave with subterranean thermal pools.",
    "source": "Slovak National Museum - Bojnice Castle Museum",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Bojnice_%28Bojnitz%29_Castle_%28by_Pudelek%29.jpg/500px-Bojnice_%28Bojnitz%29_Castle_%28by_Pudelek%29.jpg"]
  },
  {
    "id": "structure-chillon-castle",
    "name": "Chillon Castle (Château de Chillon) - Veytaux, Switzerland",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 6.9275,
      "lat": 46.4142
    },
    "date": 1005,
    "displayDate": "1005 CE",
    "description": "An island castle located on a rock on the eastern shore of Lake Geneva. Controlling the strategic narrow pass between the Bernese Alps and Lake Geneva, Chillon was expanded by the Counts of Savoy in the 13th century. Made famous by Lord Byron's 1816 poem 'The Prisoner of Chillon'.",
    "source": "Fondation du Château de Chillon",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/001_Chateau_de_Chillon_and_Dents_du_Midi_Photo_by_Giles_Laurent.jpg/500px-001_Chateau_de_Chillon_and_Dents_du_Midi_Photo_by_Giles_Laurent.jpg"]
  },
  {
    "id": "structure-hohensalzburg",
    "name": "Hohensalzburg Fortress - Salzburg, Austria",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 13.0475,
      "lat": 47.7949
    },
    "date": 1077,
    "displayDate": "1077 CE",
    "description": "Perched atop the Festungsberg cliff in Salzburg, Hohensalzburg Fortress is one of the largest fully preserved medieval castles in Europe. Commissioned in 1077 by Archbishop Gebhard, it was continuously expanded with massive bastions, mechanical cable funiculars, and royal chambers.",
    "source": "Salzburg Museum & Castle Fortress Administration",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Salzburg_-_Festung_Hohensalzburg.JPG/500px-Salzburg_-_Festung_Hohensalzburg.JPG"]
  },
  {
    "id": "structure-eilean-donan",
    "name": "Eilean Donan Castle - Highland, Scotland",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": -5.5161,
      "lat": 57.2739
    },
    "date": 1220,
    "displayDate": "1220 CE",
    "description": "Situated on a small tidal island where three sea lochs meet in the Western Highlands. Originally built in the 13th century as a defense against Viking incursions, it was destroyed during the 1719 Jacobite rising and meticulously reconstructed in the 20th century.",
    "source": "Conchra Charitable Trust",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg/500px-Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg"]
  },
  {
    "id": "structure-hohenzollern",
    "name": "Hohenzollern Castle - Bisingen, Germany",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 8.9675,
      "lat": 48.3249
    },
    "date": 1061,
    "displayDate": "1061 CE",
    "description": "The ancestral seat of the Imperial House of Hohenzollern, crowning Mount Hohenzollern at an elevation of 855 meters. The current Neo-Gothic fortress was rebuilt by King Frederick William IV of Prussia between 1850 and 1867.",
    "source": "Burg Hohenzollern Administration",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Burg_Hohenzollern_10-2016.jpg/500px-Burg_Hohenzollern_10-2016.jpg"]
  },
  {
    "id": "structure-osaka-castle",
    "name": "Osaka Castle - Osaka, Japan",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 135.5259,
      "lat": 34.6873
    },
    "date": 1583,
    "displayDate": "1583 CE",
    "description": "Construction started in 1583 by Toyotomi Hideyoshi as the centerpiece of his unified Japan. Surrounded by colossal stone ramparts, deep moats, and gold leaf decorations, Osaka Castle played a pivotal role in the Siege of Osaka (1614–1615).",
    "source": "Osaka Castle Museum",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Osaka_Castle_03bs3200.jpg/500px-Osaka_Castle_03bs3200.jpg"]
  },
  {
    "id": "structure-mehrangarh-fort",
    "name": "Mehrangarh Fort - Jodhpur, India",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 73.0185,
      "lat": 26.2978
    },
    "date": 1459,
    "displayDate": "1459 CE",
    "description": "Rising 122 meters above Jodhpur's blue city skyline, Mehrangarh was founded by Rao Jodha in 1459. Enclosed by imposing walls up to 36 meters high, the fort encompasses ornate palaces, courtyards, and ancient battle scarred gates.",
    "source": "Mehrangarh Museum Trust",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Mehrangarh_Fort_sanhita.jpg/500px-Mehrangarh_Fort_sanhita.jpg"]
  },
  {
    "id": "structure-cairo-citadel",
    "name": "Citadel of Saladin - Cairo, Egypt",
    "category": "Old World Structures",
    "type": "Point",
    "coordinates": {
      "lng": 31.2597,
      "lat": 30.0299
    },
    "date": 1176,
    "displayDate": "1176 CE",
    "description": "A medieval Islamic fortification constructed by Saladin on Mokattam Hill in 1176 to protect Cairo against Crusader forces. Served as the seat of government in Egypt for over 700 years until the late 19th century.",
    "source": "Egyptian Ministry of Tourism and Antiquities",
    "images": ["https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Flickr_-_HuTect_ShOts_-_Citadel_of_Salah_El.Din_and_Masjid_Muhammad_Ali_%D9%82%D9%84%D8%B9%D8%A9_%D8%B5%D9%84%D8%A7%D8%AD_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D8%A7%D9%84%D8%A3%D9%8A%D9%88%D8%A8%D9%8A_%D9%88%D9%85%D8%B3%D8%AC%D8%AF_%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D9%84%D9%8A_-_Cairo_-_Egypt_-_17_04_2010_%284%29.jpg/500px-thumbnail.jpg"]
  },
  {
    id: "structure-fleckenstein",
    name: "Fleckenstein Castle - Lembach, Alsace, France",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: 7.77194444, lat: 49.04472222 },
    date: 1165,
    displayDate: "1165 CE",
    description: "A castle carved into and on top of a 52-metre sandstone fin in the Vosges, its stairs, cisterns and rooms hollowed from the living rock so that the keep and the cliff are one body. First recorded in 1165 and blown up by the French in 1680, it was never rebuilt. Rock-cut castles like Fleckenstein raise the old-world question in its sharpest form: were the medieval lords building, or moving into something they found?",
    source: "Alsace Heritage Council / Holy Roman Empire Charters",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Fleckenstein.jpg/960px-Fleckenstein.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"]
  },
  {
    id: "structure-forte-da-graca",
    name: "Forte da Graça (Fort of Our Lady of Grace) - Elvas, Portugal",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -7.1615, lat: 38.8921 },
    date: 1763,
    displayDate: "1763-1792 CE",
    description: "A perfect star fortress crowning a hill above Elvas, designed by the Count of Lippe after the Seven Years' War, with concentric bastions, a hidden governor's house and three-tier cannon galleries engineered to geometric perfection. Star forts ring the globe from Portugal to Goa to Manila, all 'built' within a few generations by nations that could not agree on anything else. Old-world researchers see one inherited design, not a hundred separate inventions.",
    source: "Portuguese Directorate-General for Cultural Heritage / UNESCO",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Forte_da_Gra%C3%A7a_December_2016-3.jpg/1280px-Forte_da_Gra%C3%A7a_December_2016-3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"]
  },
  {
    id: "structure-king-alfreds-tower",
    name: "King Alfred's Tower - Stourhead, Somerset, England",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -2.3650446, lat: 51.1148273 },
    date: 1772,
    displayDate: "1772 CE",
    description: "A triangular brick tower 49 metres high, standing on the spot where King Alfred is said to have raised his standard against the Danes in 878 before the battle that saved Christian England. Henry Hoare built it as a 'folly', the polite eighteenth-century word for a monument no one needs. A thousand years on, a cross-shaped tower marks the place where a king chose to fight for the faith rather than pay tribute to the pagans.",
    source: "National Trust / Anglo-Saxon Chronicle",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/King_Alfred%27s_Tower_view_from_west.jpg/1280px-King_Alfred%27s_Tower_view_from_west.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"]
  },
  {
    id: "america-newport-tower",
    name: "The Newport Tower - Newport, Rhode Island",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -71.3067, lat: 41.4866 },
    date: 1400,
    displayDate: "Disputed: c. 1400 or 1670s",
    description: "A round stone tower on eight arched pillars in a park in Newport, already standing and 'old' when Governor Benedict Arnold's 1677 will called it 'my stone-built windmill' - which has been the official explanation ever since, despite the fact that no windmill in history was built that way. Its design matches the round churches of the Knights Templar and the 12th-century baptistery at Tønsberg, Norway; it is built in Norse units of measurement; its windows are aligned so the rising sun on the winter solstice shines through to an egg-shaped keystone; and the 1507 Mercator and 1569 maps show a 'Norman Villa' on Narragansett Bay before any Englishman arrived. Carbon dating of the mortar gave dates from 1400 to 1700 depending on who was asking. It is a Templar baptistery to the people who have measured it and a colonial mill to the people who have not.",
    source: "William Penhallow, 'Astronomical Alignments in the Newport Tower' (1998); Andrew Sinclair, 'The Sword and the Grail' (1992); Jan Heinemeier & Hogne Jungner, mortar radiocarbon study (1993)",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Newport_Tower_-_Newport%2C_RI_%2851488606239%29.jpg/1280px-Newport_Tower_-_Newport%2C_RI_%2851488606239%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"]
  },
  {
    id: "america-mystery-hill-stonehenge",
    name: "America's Stonehenge (Mystery Hill) - Salem, New Hampshire",
    category: "Old World Structures",
    categories: ["Old World Structures", "Megaliths / Structures"],
    type: "Point",
    coordinates: { lng: -71.21, lat: 42.84 },
    date: -2000,
    displayDate: "Disputed: c. 2000 BC or colonial",
    description: "Thirty acres of stone chambers, standing stones, walls and a 4.5-ton grooved 'sacrificial table' with a drain channel and a hidden speaking tube beneath it, on a hilltop north of Boston. Radiocarbon dates from charcoal under the walls run to 2000 BC; the standing stones around the perimeter mark the solstice and equinox sunrises and sunsets and the lunar standstills; and Barry Fell read inscriptions on the site as Iberian Punic and Ogham dedicating it to the Phoenician sun god Bel - in whose honour, on a table like that one, children were burned in Carthage. The alternative is that a colonial farmer named Pattee built dozens of corbelled stone chambers for root storage with astronomical alignments by accident. It has been a tourist site since 1958; H.P. Lovecraft visited and was inspired.",
    source: "Barry Fell, 'America B.C.' (1976) ch. 7; Mary Gage, 'America's Stonehenge Deciphered' (2006); Geochron Laboratories radiocarbon samples (1969-1995)",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/America_Stonehenge.jpg/500px-America_Stonehenge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"]
  },
  {
    id: "structure-chronicles-of-georgia",
    name: "The Chronicles of Georgia Monument - Tbilisi, Georgia",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: 44.7896, lat: 41.8019 },
    date: 1985,
    displayDate: "1985 (unfinished)",
    description: "Sixteen bronze-clad concrete pillars up to 35 metres tall on a hill above the Tbilisi Sea, raised by the sculptor Zurab Tsereteli from 1985 and never finished: the upper registers carry the kings, queens and heroes of three thousand years of Georgian history, the lower registers the life of Christ, and a chapel marks the spot where St. Nino is said to have planted the cross that converted the kingdom in AD 337 - the second nation on earth to adopt Christianity. It looks like something from a lost civilization because it was designed to, by a Soviet-era artist working at the scale of the pagan colossi of antiquity but with the Gospel on the ground floor. Almost no one outside Georgia knows it exists.",
    source: "Zurab Tsereteli, 'Chronicle of Georgia' (Tbilisi, 1985-); Georgian National Tourism Administration",
    images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Photos_taken_during_HGN_workshop_in_Tbilisi_in_May_2024_5.jpg/1280px-Photos_taken_during_HGN_workshop_in_Tbilisi_in_May_2024_5.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail", "https://pbs.twimg.com/media/HMnpKv4WsAAfzeC.jpg", "https://pbs.twimg.com/media/HMnp_e0WQAAbJG3.png"]
  },
  {
    // Merged from Logan's approved community submission (Firestore id user_1787961279105, Aug 2026).
    // The id is kept so links already shared as ?featureId=user_1787961279105 keep working; the
    // original /uploads/ images were lost with the old Cloud Run disk and are replaced below.
    id: "user_1787961279105",
    name: "Texas State Capitol - Austin, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -97.740338, lat: 30.274682 },
    date: 1888,
    displayDate: "1882-1888 CE",
    description: "This Atlantean palace of a Capitol was supposedly built between 1882 and 1888, after the Capitol that stood before it burned in a mysterious fire in 1881.\n\nAt the time, Austin had a population of only around 10,000–12,000 people, so you can only imagine how massive and out of place this structure must have appeared rising over the relatively small city. Believe it or not this structure was built with borrowed money from a syndicate out of Chicago. Texas swapped land for funding this which to me, is a red flag immediately.\n\nThe architect was Elijah E. Myers, one of those mysterious 19th-century architects who seems to pop up repeatedly designing incredibly elaborate monumental buildings. The labor story gets interesting as well. Prison labor was used on the project, while immigrant stonecutters were brought in from overseas during a labor dispute. The contractor even ended up facing legal trouble over bringing foreign workers into the country under contract—it's a whole rabbit hole of its own.\n\nThen there's the opening. Interestingly, historical accounts indicate that when this enormous building was first occupied, portions of it were still without their proper furniture and furnishings, with that process continuing afterward.\n\nAnd remember what the mainstream construction story itself requires: enormous quantities of Texas granite had to be quarried and transported, a dedicated railroad connection was used to move the stone, ironwork was being produced elsewhere in the state, skilled workers were being brought across the Atlantic, and parts of the dome's iron framework came from Belgium—all coming together in Austin during a roughly six-year construction period.\n\nIf you're interested in this type of research but don't know where to start, start with your own state capitol, courthouse, city hall, post office, or other monumental government building. Follow the architects, contractors, labor, materials, transportation, construction timelines and what stood on the site beforehand.\n\nThere are plenty of good data points with this one—but I'll leave some of those rabbit holes for you to find yourself.",
    source: "LuminaryLighthouse - Independent historical research; Luminary Lighthouse (YouTube): 'Don't Ya Think It's Funny?! Texas State Capitol' (2024), 'The Texas Capitol: Empty Rooms, Toxic Labor & 3 Million Acres' (2026), 'Texas Capitol Part 2' (2026); Texas State Preservation Board; Southwestern Historical Quarterly",
    images: ["https://www.youtube.com/watch?v=p3QSt10xktk", "https://www.youtube.com/watch?v=OGr86MjbeCY", "https://www.youtube.com/watch?v=MzvhhsV0j1w", "https://www.youtube.com/watch?v=U5wsFGNsDZA", "https://www.youtube.com/watch?v=RwIZew36kkg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/TexasStateCapitol-2010-01.JPG/1280px-TexasStateCapitol-2010-01.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/CongressAveJul2010.JPG/1280px-CongressAveJul2010.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Texas_Capitol_Rotunda_Dome_Interior.jpg/1280px-Texas_Capitol_Rotunda_Dome_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/TexasSenateChamberAustinTX.JPG/1280px-TexasSenateChamberAustinTX.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://upload.wikimedia.org/wikipedia/commons/f/fd/SecondTexasStateCapitol.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://upload.wikimedia.org/wikipedia/commons/b/b3/Temporary_Capitol_%286144686311%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Texas_capitol_goddess_1888.jpg/1280px-Texas_capitol_goddess_1888.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Logan (Luminary Lighthouse)",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-austin-moonlight-towers",
    name: "Austin Moonlight Towers - Austin, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -97.77119, lat: 30.26639 },
    date: 1894,
    displayDate: "1894-1895 CE",
    description: "In 1894 Austin bought 31 iron arc-light towers, each 165 feet tall, which were lit in 1895 and bathed whole neighbourhoods in what residents called artificial moonlight. Fifteen still stand - the last moonlight towers in the world - and the one in Zilker Park (pinned here) becomes a giant Christmas tree every December. Detroit, Los Angeles, San Jose and New Orleans had already tried tower lighting and were giving it up. Luminary Lighthouse asks why Austin bought into a technology other cities had abandoned a decade earlier, and floats the idea that the towers were already standing and the arc lamps were simply bolted on: a surviving piece of old-world infrastructure hiding in plain sight.",
    source: "Luminary Lighthouse (YouTube): 'Moon Towers of Austin, Detroit, LA & More' (2025); City of Austin / Texas Historical Commission",
    images: ["https://www.youtube.com/watch?v=Mco34zD0WoQ", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Moonlight_tower_Austin_2007.jpg/1280px-Moonlight_tower_Austin_2007.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Austin%2C_TX_Moonlight_tower_with_the_moon.jpg/1280px-Austin%2C_TX_Moonlight_tower_with_the_moon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-austin-granite-dam",
    name: "Great Granite Dam (Austin Dam) - Austin, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -97.78556, lat: 30.29389 },
    date: 1893,
    displayDate: "1890-1893 CE (failed 1900)",
    description: "Austin's first dam across the Colorado River was a granite-faced wall more than a thousand feet long and some 60 feet high, finished in 1893 to power the city's waterworks, streetcars and street lights. On 7 April 1900 floodwater poured over the crest, a section of the dam gave way, and the surge destroyed the powerhouse below; Tom Miller Dam now stands on the same site. Luminary Lighthouse notes that its granite came from the same quarry as the State Capitol and the Tarrant County Courthouse, that an engineer who warned about the porous limestone foundation resigned in 1892, and that the collapse came five months before the 1900 hurricane erased Galveston - one more disaster in a run of them that, to the channel, looks less like bad luck than a pattern.",
    source: "Luminary Lighthouse (YouTube): 'Austin's Dam Break 5 Months Before Galveston's Erasing' (2025); Street Railway Review, 15 May 1900; Lower Colorado River Authority",
    images: ["https://www.youtube.com/watch?v=OD_NMyQEkMc", "https://upload.wikimedia.org/wikipedia/commons/d/d7/Street_Railway_Review_-_Vol_X_No_5_-_May_15_1900_-_p_275_-_Failure_of_the_Austin_Dam_-_Photo_6.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://upload.wikimedia.org/wikipedia/commons/c/c7/FMIB_33153_Austin_Dam_During_Flood_of_April_7%2C_1900.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-alamo-mission-tunnels",
    name: "The Alamo & the Mission Tunnels - San Antonio, Texas",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -98.48611, lat: 29.42583 },
    date: 1718,
    displayDate: "Founded 1718 CE; tunnels undated",
    description: "The Alamo began as Misión San Antonio de Valero, founded by Franciscans in 1718 and remembered for the siege of 1836. Newspaper reports from 1906 and 1909, which Luminary Lighthouse reads in full, describe a tunnel entered beneath one of the old monks' cells: about five feet wide and seven high, arched and plastered, running some two and a half miles south to Mission Concepción and two miles north to an old stone blockhouse in San Pedro Park, possibly continuing nine miles to Mission Espada and passing beneath the San Antonio River. The articles say well-diggers and sewer crews broke into it and that the Alamo's defenders never knew it was there. The channel doubts that 18th-century friars and mission labourers cut miles of tunnel through San Antonio's clay without lamps or ventilation, and links it to tunnels reported under the city's old state asylum.",
    source: "Luminary Lighthouse (YouTube): 'Remember the Alamo's Tunnels? 1909 Article Blew a Texan's Mind!' (2024); New York Press (1909); 'The Mysterious Tunnels of the Alamo' (1906); San Antonio Missions World Heritage Site",
    images: ["https://www.youtube.com/watch?v=FkXJbfr_mRU", "https://www.youtube.com/watch?v=Opbv2koBbZU", "https://www.youtube.com/watch?v=gssWdBC0dMs", "https://www.youtube.com/watch?v=U3jZY68VKjs", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Alamo_pano.jpg/1280px-Alamo_pano.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail", "https://upload.wikimedia.org/wikipedia/commons/d/dd/1854_Alamo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-old-tunnel-fredericksburg",
    name: "Old Tunnel (Fredericksburg & Northern Railway) - Fredericksburg, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -98.821, lat: 30.101 },
    date: 1913,
    displayDate: "1913 CE",
    description: "A 920-foot railway tunnel cut through solid limestone between Fredericksburg and Comfort for the Fredericksburg and Northern Railway in 1913. Trains used it until 1941, when the line was pulled up for wartime steel, and it is now home to some three million Mexican free-tailed bats in the smallest state park in Texas. Luminary Lighthouse points out that the tunnel alone reportedly consumed about three quarters of the railway's budget, for a town of under 3,000 with no mining or timber boom, that the company was in financial trouble and sold within four years, and that the line lasted under thirty. The channel's reading: the railway story covers a tunnel that was already there.",
    source: "Luminary Lighthouse (YouTube): 'Old Texas Tunnel From The Old World' (2025); Texas Parks and Wildlife Department",
    images: ["https://www.youtube.com/watch?v=6yKCa_25ohM", "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Old_tunnel_state_park_tunnel_2013.jpg/1280px-Old_tunnel_state_park_tunnel_2013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-waco-suspension-bridge",
    name: "Waco Suspension Bridge - Waco, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -97.12716, lat: 31.56122 },
    date: 1870,
    displayDate: "1868-1870 CE",
    description: "When it opened in 1870 the Waco Suspension Bridge was the longest single-span suspension bridge west of the Mississippi: a 475-foot span hung from twin towers of nearly three million bricks with crenellated, castle-like tops, built by the private Waco Bridge Company with cable and design from John A. Roebling's company, later famous for the Brooklyn Bridge. Luminary Lighthouse's 'That Doesn't Fit' series on Waco starts here - a town of about 3,000 financing a bridge the channel puts at $141,000, tolls collected by lodge members from a bucket lowered off a tower, and towers later stuccoed over and stripped of their tips - and goes on through the courthouse, city hall, schools and an extraordinary number of grand churches for the population, which the channel argues describe a ready-made city rather than a frontier town.",
    source: "Luminary Lighthouse (YouTube): 'Waco, Texas: The City That Doesn't Fit | Part 1' (2026); 'Waco Texas: Enormous Churches That Don't Fit | Part 3' (2026); Texas State Historical Association",
    images: ["https://www.youtube.com/watch?v=ssI32lxu_k8", "https://www.youtube.com/watch?v=pRToqrdecio", "https://www.youtube.com/watch?v=BDnuOaHvqeE", "https://www.youtube.com/watch?v=O92hSMp-BPg", "https://www.youtube.com/watch?v=J-a3IxQVekE", "https://upload.wikimedia.org/wikipedia/commons/4/42/WacoBridge01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Waco_Suspension_bridge_5.jpg/1280px-Waco_Suspension_bridge_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-baylor-old-main",
    name: "Baylor Old Main & the Waco Schools - Waco, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -97.12011, lat: 31.54573 },
    date: 1887,
    displayDate: "1886-1887 CE",
    description: "Baylor University left Independence, Texas, in 1886 to merge with Waco University, and Old Main (completed 1887) and Burleson Hall (1888) still anchor its Burleson Quadrangle. In Part 2 of its Waco series Luminary Lighthouse counts the schools - about 15 for 7,300 residents in 1878 and 24 for some 20,000 by 1902 - and follows Add-Ran College, later TCU, which moved into the old Waco Female College building in 1895 and left for Fort Worth after a fire gutted it in 1910. The channel's argument is that Waco's campuses were too many and too grand for the town, and that buildings were given a school's name, used for a while, then burned or abandoned.",
    source: "Luminary Lighthouse (YouTube): 'Waco, Texas: The Schools That Don't Fit | Part 2' (2026); 'The Two Universities in Old Waco Tx and Beyond' (2025); Baylor University; Texas Christian University archives",
    images: ["https://www.youtube.com/watch?v=kcsQNS29I80", "https://www.youtube.com/watch?v=4zdw4gTA54Y", "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Baylor_University_1892_front.png/1280px-Baylor_University_1892_front.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-old-red-courthouse-dallas",
    name: "Old Red (Dallas County Courthouse) - Dallas, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -96.80694, lat: 32.77917 },
    date: 1892,
    displayDate: "1890-1892 CE",
    description: "'Old Red', the Dallas County Courthouse of 1892, is a Richardsonian Romanesque building of red sandstone designed by Max A. Orlopp Jr.; four of the five courthouses before it on the site were lost to fire, and its tall clock tower was taken down in 1919, officially for structural reasons, and only recreated during a modern restoration. Luminary Lighthouse opens its 'Atlantean Palaces of Small-Town Texas' series here. The most-watched part moves on through Ellis, Shelby, Panola, Johnson, Cooke, Hood, Lavaca and Matagorda counties, asking how stone courthouses kept 'burning', how they went up in one or two years, and why the same story repeats from county to county.",
    source: "Luminary Lighthouse (YouTube): 'Atlantean Palaces of Small-Town Texas PT2' (2024); 'Dallas Texas Y'awwlll!!!' (2025); Old Red Museum / Dallas County",
    images: ["https://www.youtube.com/watch?v=ndcgqLJTmg0", "https://www.youtube.com/watch?v=GaCF1gm4qpk", "https://www.youtube.com/watch?v=SwZRmHt4zxc", "https://upload.wikimedia.org/wikipedia/commons/9/9f/Dallas_County_Courthouse_%281909%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-ellis-county-courthouse",
    name: "Ellis County Courthouse - Waxahachie, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -96.84769, lat: 32.38563 },
    date: 1897,
    displayDate: "1895-1897 CE",
    description: "James Riely Gordon's Ellis County Courthouse (1895-1897) is the showpiece of Texas courthouse architecture: pink granite and red sandstone around a central clock tower, with carved faces at the entrances that local legend says a stonecarver modelled on a woman he loved. Luminary Lighthouse reads its spiral ornaments as 'electromagnetic coils' and points to Masonic symbols in the stonework. A companion short counts 18 Texas courthouses credited to Gordon in 14 years, several finishing and starting in the same year, and asks how one architect - often selling plans that local contractors then built - produced so many monumental stone buildings so fast, and where the stone and master carvers came from.",
    source: "Luminary Lighthouse (YouTube): 'Atlantean Palaces of Small-Town Texas PT2' (2024); 'James Riley Gordon's 18 Texas Courthouses in 14 Years!' (2026); Texas Historical Commission, Texas Historic Courthouse Preservation Program",
    images: ["https://www.youtube.com/watch?v=ndcgqLJTmg0", "https://www.youtube.com/watch?v=PZ7JY3L2pyU", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Ellis_County_Courthouse%2C_Main_Street_and_Rogers_Street%2C_Waxahachie%2C_TX.jpg/1280px-Ellis_County_Courthouse%2C_Main_Street_and_Rogers_Street%2C_Waxahachie%2C_TX.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-shelby-county-courthouse",
    name: "Shelby County Courthouse - Center, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -94.18129, lat: 31.79507 },
    date: 1885,
    displayDate: "1882-1885 CE",
    description: "A brick courthouse in the style of an Irish castle - turrets, battlements and a central tower - finished in Center, Texas, in 1885 by the Irish-born builder J. J. E. Gibson, who also built a near-identical twin for neighbouring Panola County at Carthage that has since been demolished. Luminary Lighthouse cites the official account that Gibson made all two million bricks himself and hauled mortar sand by ox-cart some 40 miles from Louisiana, and calls it 'just another narrative attached to an Old World structure in Texas'.",
    source: "Luminary Lighthouse (YouTube): 'Just another narrative attached to an Old World structure in Texas' (2025); 'Atlantean Palaces of Small-Town Texas PT2' (2024); Texas Historical Commission",
    images: ["https://www.youtube.com/watch?v=IphO7BTM0wk", "https://www.youtube.com/watch?v=ndcgqLJTmg0", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Shelby_County_Courthouse_Center_Wiki.jpg/1280px-Shelby_County_Courthouse_Center_Wiki.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-mitchell-county-courthouse",
    name: "Mitchell County Courthouse - Colorado City, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -100.86883, lat: 32.39034 },
    date: 1883,
    displayDate: "1883 CE (rebuilt c. 1924)",
    description: "Colorado City's first courthouse went up in 1883, when the town was barely three years old: a two-storey Italianate brick building with a mansard roof and cupola, designed by Martin, Byrnes & Johnston. It was torn down after it turned out to have been built in the right-of-way of Oak Street, and the present Classical Revival courthouse dates from about 1924. Luminary Lighthouse leads Part 3 of 'Atlantean Palaces of Small-Town Texas' with this story, then moves on to Tyler, New Braunfels, Llano and Bastrop: duplicate designs, one-year builds, towers lowered or 'chopped', and stone courthouses that burn.",
    source: "Luminary Lighthouse (YouTube): 'Atlantean Palaces of Small Town Texas PT3' (2024); Texas Historical Commission",
    images: ["https://www.youtube.com/watch?v=u-OIJZoJtyU", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Mitchell_County_Courthouse_September_2020.jpg/1280px-Mitchell_County_Courthouse_September_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-tarrant-county-courthouse",
    name: "Tarrant County Courthouse - Fort Worth, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -97.33278, lat: 32.75722 },
    date: 1895,
    displayDate: "1893-1895 CE",
    description: "Fort Worth's Renaissance Revival courthouse, built 1893-1895 to designs by Gunn & Curtis, stands on the bluff above the Trinity River in pink Texas granite from the same Burnet County quarry that supplied the State Capitol; its cost reportedly so angered taxpayers that the commissioners who approved it were voted out. Luminary Lighthouse asks how quarrymen cut, shipped 185 miles and set that much granite in two years - in the same decades the quarry was also feeding the Capitol, the Austin dam and miles of Galveston jetties - and notes that the courthouse before it was itself a one-year build after its predecessor burned.",
    source: "Luminary Lighthouse (YouTube): 'Tarrant County CH FortWorth Tx' (2025); Tarrant County / Texas Historical Commission",
    images: ["https://www.youtube.com/watch?v=qAJtqL51SI0", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Tarrant_Court_House_%281_of_1%29.jpg/1280px-Tarrant_Court_House_%281_of_1%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-old-brazoria-county-courthouse",
    name: "Old Brazoria County Courthouse & 'Brazoria County's Folly' - Angleton, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -95.43131, lat: 29.16808 },
    date: 1897,
    displayDate: "1897 CE (Brazoria courthouse 1894)",
    description: "Brazoria County built two monumental courthouses in three years. In 1894 a J. Riely Gordon courthouse went up in the old river town of Brazoria; in 1896 the county seat moved to the new railroad town of Angleton, and the Brazoria building, used for barely two years, became known as 'Brazoria County's Folly'. Angleton got this courthouse in 1897 from Eugene T. Heiner, reusing his plans for Matagorda County; it later lost its tower and was remodelled in the 20th century. Luminary Lighthouse calls the abandoned Brazoria courthouse one of the biggest 'smoking guns' for pre-existing infrastructure, and a companion video traces how fires, storms, county-seat moves and 'progress' erased most of Heiner's other courthouses and jails.",
    source: "Luminary Lighthouse (YouTube): 'Brazoria Counties Folly' (2025); 'Eugene T Heiner's Creations & Patterns of a Texas Architect' (2025); Brazoria County Historical Museum",
    images: ["https://www.youtube.com/watch?v=nfe63YMKMM0", "https://www.youtube.com/watch?v=uWAlV8Rp_jc", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Angleton_TX_Old_Brazoria_county_courthouse_DSC_6265_ad.JPG/1280px-Angleton_TX_Old_Brazoria_county_courthouse_DSC_6265_ad.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-el-paso-high-school",
    name: "El Paso High School ('The Lady on the Hill') - El Paso, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -106.49111, lat: 31.77306 },
    date: 1916,
    displayDate: "1914-1916 CE",
    description: "'The Lady on the Hill' is a Greco-Roman temple of a school by Trost & Trost on the slopes of the Franklin Mountains, opened in 1916 with marble floors, quarter-sawn oak, a copper-ceilinged auditorium and its own stadium, in a city Luminary Lighthouse puts at about 39,000 people and whose previous high school once graduated a class of two. The channel concentrates on what lies beneath: brick-arched tunnels and sealed rooms, a former custodian's account of a classroom found sealed up with old desks and notebooks inside, and basement arches facing the mountains that were later filled with concrete. Official explanations range from ventilation to bomb shelters; the video asks whether the school was inherited and repurposed rather than built.",
    source: "Luminary Lighthouse (YouTube): 'El Paso High School & It's Many Question's' (2025); 'El Paso & Daniel Burnham' (2025); El Paso Independent School District",
    images: ["https://www.youtube.com/watch?v=IRrR4TcNtzI", "https://www.youtube.com/watch?v=Dgv2BiBpiUQ", "https://upload.wikimedia.org/wikipedia/commons/0/0c/EP_High_School.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-bishops-palace-galveston",
    name: "Bishop's Palace (Gresham's Castle) - Galveston, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -94.78194, lat: 29.30472 },
    date: 1892,
    displayDate: "1887-1892 CE",
    description: "Gresham's Castle, better known as the Bishop's Palace, is a 19,000-square-foot Victorian mansion of granite, limestone and sandstone designed by Nicholas J. Clayton for Walter Gresham and finished in 1892; it came through the 1900 hurricane and was bought by the Catholic diocese in 1923. In a 69-minute deep dive into Galveston, Luminary Lighthouse tallies the island's great fires - 1858, 1869, 1877 and the 1885 blaze that took some 40 blocks - questions how one architect is credited with dozens of the city's finest buildings, reads the palace's spires and finials as more than decoration, and widens out to the great fires of New Orleans, Portsmouth, New York and Chicago: the 'erasing of the Old World'.",
    source: "Luminary Lighthouse (YouTube): 'N.N.U.T.S. PT1 Climate or Conspiracy: Galveston's Disasters and other Old World Oddities' (2024); 'Galveston's endless rabbit holes' (2025); Galveston Historical Foundation; Howard Barnstone, 'The Galveston That Was' (1966)",
    images: ["https://www.youtube.com/watch?v=yR6GaahAShE", "https://www.youtube.com/watch?v=K3vs9avQF8A", "https://www.youtube.com/watch?v=UgW37pvOIog", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/PRINCIPAL_%28SOUTH%29_SIDE_-_Colonel_Walter_Gresham_House%2C_1402_Broadway%2C_Galveston%2C_Galveston_County%2C_TX_HABS_TEX%2C84-GALV%2C26-1.tif/lossy-page1-1280px-PRINCIPAL_%28SOUTH%29_SIDE_-_Colonel_Walter_Gresham_House%2C_1402_Broadway%2C_Galveston%2C_Galveston_County%2C_TX_HABS_TEX%2C84-GALV%2C26-1.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-galveston-seawall",
    name: "Galveston Seawall & Grade Raising - Galveston, Texas",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -94.77417, lat: 29.3025 },
    date: 1904,
    displayDate: "1902-1904 CE (first section)",
    description: "After the 1900 hurricane killed thousands, Galveston built a curved concrete seawall - the first 3.3 miles between September 1902 and July 1904, extended to more than ten miles by 1963 - and then raised the city behind it, jacking up some 2,000 buildings and pumping in millions of cubic yards of sand to lift about 500 blocks by as much as 17 feet. Luminary Lighthouse lists the material involved, thousands of rail-car loads of granite, sand, cement and pilings, and asks how a devastated city did all of this within a few years. A companion video collects newspaper fragments from September 1900, including one claiming a seawall could never be built on Galveston's shifting sand.",
    source: "Luminary Lighthouse (YouTube): 'Galveston's Raising & Sea Wall Construction' (2025); 'Galveston's 1900 Hurricane was Predicted' (2025); Texas State Historical Association; U.S. Army Corps of Engineers",
    images: ["https://www.youtube.com/watch?v=zploAi0iglM", "https://www.youtube.com/watch?v=9IEuYK6xcNM", "https://upload.wikimedia.org/wikipedia/commons/3/3c/Building_the_Sea_Wall%2C_Galveston%2C_Tex._%286838571776%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/No._3%2C_Sea_Wall%2C_From_West_of_Rapid_Fire_Battery%2C_Fort_Crockett_-_NARA_-_278143.jpg/1280px-No._3%2C_Sea_Wall%2C_From_West_of_Rapid_Fire_Battery%2C_Fort_Crockett_-_NARA_-_278143.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-lutcher-memorial-church",
    name: "Lutcher Memorial Church - Orange, Texas",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -93.73778, lat: 30.09333 },
    date: 1912,
    displayDate: "1908-1912 CE",
    description: "Frances Ann Lutcher built this domed Classical Revival church as a memorial to her husband, the lumber baron Henry J. Lutcher; it was completed in 1912 and is now the First Presbyterian Church of Orange. Luminary Lighthouse points to its 104-foot copper dome over an opalescent glass 'celestial eye', windows said to be prize-winners from the 1893 Chicago World's Fair, and the claim that it was the first air-conditioned public building west of the Mississippi, and asks what a church like this is doing in a sawmill town. The same video looks at the county courthouse down the street, which the channel says burned three times, and at the canals around Orange, which it calls 'not from our civilization'.",
    source: "Luminary Lighthouse (YouTube): 'Orange Tx, Whyyyy?!?!' (2025); 'Lutcher Memorial Church in Lil Old Orange Tx' (2026); National Register of Historic Places",
    images: ["https://www.youtube.com/watch?v=oGWMgfouAbk", "https://www.youtube.com/watch?v=oUkAA3Pf6no", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Lutcher_memorial_church_tx_2015.jpg/1280px-Lutcher_memorial_church_tx_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-milano-great-wall-of-texas",
    name: "The Unknown Great Wall of Texas (Milano) - Milano, Milam County, Texas",
    category: "Old World Structures",
    categories: ["Old World Structures", "Megaliths / Structures", "Ley Lines"],
    type: "Point",
    coordinates: { lng: -96.86475, lat: 30.71064 },
    date: null,
    displayDate: "Undated (reported in the 1890s press)",
    description: "Luminary Lighthouse's most-watched video starts from a 19th-century newspaper report of a masonry wall 'almost as great as the famous Chinese wall', running about 20 miles through Milano in Milam County - 10 to 15 feet high and as many thick, mostly underground - with a temple of 200 lofty pillars nearby, which the article credited to the people of the Mexican plateau. A second report describes a hilltop at Deanville in neighbouring Burleson County ringed by a circular stone wall 30 to 40 feet high enclosing some 40 acres, with ditches, earthworks and a 'continuous subterranean gallery'. The video sets these beside the better-known buried Rock Wall under Rockwall, Texas, which geologists describe as natural sandstone dikes, and argues for a recent cataclysm that buried an earlier civilization along a Texas ley line. A follow-up asks whether the Brazos River locks and dams built soon after were meant to flood the sites. Nothing at Milano has been excavated or confirmed.",
    source: "Luminary Lighthouse (YouTube): 'Don't Ya Think It's Funny?! The Unknown Great Wall of Texas' (2025); 'What R Dams Hiding & A Brazos River Theory' (2025); 19th-century Texas newspaper reports (Milano and Deanville)",
    images: ["https://www.youtube.com/watch?v=G0TF0Q9Ftkg", "https://www.youtube.com/watch?v=8jrJ2oSpCqc", "https://www.youtube.com/watch?v=tpbDbcpEL1M", "https://i.ytimg.com/vi/G0TF0Q9Ftkg/maxresdefault.jpg"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-fort-saint-louis-texas",
    name: "Fort Saint-Louis (La Salle's Colony) - Garcitas Creek, Matagorda Bay, Texas",
    category: "Old World Structures",
    categories: ["Old World Structures", "Archaeological Finds"],
    type: "Point",
    coordinates: { lng: -96.6845, lat: 28.76233 },
    date: 1685,
    displayDate: "1685-1689 CE",
    description: "René-Robert Cavelier de La Salle meant to plant a French colony at the mouth of the Mississippi but landed nearly 400 miles off course on Matagorda Bay, and in 1685 built Fort Saint-Louis on Garcitas Creek; within four years disease, Karankawa attacks and La Salle's murder by his own men had finished it, and Spain later placed a presidio on the same ground. The standard picture is a two-storey house of salvaged ship's timbers roofed with buffalo hides. Luminary Lighthouse - whose channel began as the 'Luminary Lighthouse of Matagorda Island' - sets that against 19th-century articles describing a fort 90 feet square with adobe-brick walls, a large stone building carved with names, dates and French words, a two-gun bastion, and ditches and embankments for 200 to 300 people, and suggests La Salle's forts were far larger, geometric star forts.",
    source: "Luminary Lighthouse (YouTube): 'Matagorda Bay's Dirty Large Secret' (2025); Texas Historical Commission, Fort St. Louis excavations; Alonso de León, sketch of the ruins (1689)",
    images: ["https://www.youtube.com/watch?v=NqUEYO_PhNU", "https://upload.wikimedia.org/wikipedia/commons/7/79/Fort_Saint_Louis_by_Alonso_DeLeon.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-fort-jefferson",
    name: "Fort Jefferson - Dry Tortugas, Florida",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -82.8731, lat: 24.6283 },
    date: 1846,
    displayDate: "1846-1875 CE (never completed)",
    description: "The largest brick masonry structure in the Americas: a six-sided, three-tiered coastal fortress of more than 16 million bricks covering 16 acres of Garden Key in the Dry Tortugas, 68 miles west of Key West. Construction began in 1846 and dragged on for some thirty years without ever being finished; it held Union deserters and Dr. Samuel Mudd, convicted over the Lincoln assassination. In one of its most-watched videos Luminary Lighthouse asks who really laid those bricks on a key with no fresh water, and places Fort Jefferson in a worldwide network of more than 300 star forts, from Bourtange and Palmanova to Elvas, which the channel argues were designed around sacred geometry, water and sound as energy structures rather than simply as gun platforms.",
    source: "Luminary Lighthouse (YouTube): 'Don't Ya Think It's Funny?!? Fort Jefferson's Improbabilities & Forgotten Harmony' (2024); 'THAT DONT FIT - Mask, Aztalan and Broke Forts!' (2026); National Park Service, Dry Tortugas National Park",
    images: ["https://www.youtube.com/watch?v=tv60s2lxwgQ", "https://www.youtube.com/watch?v=KHVfeeo82pc", "https://upload.wikimedia.org/wikipedia/commons/5/5f/Fort-Jefferson_Dry-Tortugas.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Fort_Jefferson_Dry_Tortugas_from_the_air_April_1989_01.jpg/1280px-Fort_Jefferson_Dry_Tortugas_from_the_air_April_1989_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-castillo-de-san-marcos",
    name: "Castillo de San Marcos - St. Augustine, Florida",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -81.31139, lat: 29.89778 },
    date: 1695,
    displayDate: "1672-1695 CE",
    description: "The oldest masonry fort in the continental United States: a four-bastioned star fort of coquina shell-stone that Spain began in 1672, after an English privateer's raid burned St. Augustine, and finished in 1695. Its soft coquina walls famously absorbed cannonballs rather than shattering. Luminary Lighthouse highlights an 1897 newspaper report that the fort was connected by an underground passage to the old Spanish cathedral, a church the official record dates more than a century later and some distance away, and notes the account that wooden forts stood on the spot before it. The same short turns to San Francisco, where the Second Street Cut sliced Rincon Hill and its mansions down by some 87 feet.",
    source: "Luminary Lighthouse (YouTube): 'THAT DONT FIT - Fort Tunnels and Hills' (2026); National Park Service, Castillo de San Marcos National Monument",
    images: ["https://www.youtube.com/watch?v=ox5S7krvKe4", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Aerial_view_of_the_Castillo_de_San_Marcos%2C_St._Augustine%2C_FL_2025-05-20.jpg/1280px-Aerial_view_of_the_Castillo_de_San_Marcos%2C_St._Augustine%2C_FL_2025-05-20.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-sibley-mill-powder-works",
    name: "Sibley Mill & Confederate Powder Works - Augusta, Georgia",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -81.99198, lat: 33.48728 },
    date: 1882,
    displayDate: "1880-1882 CE (Powder Works 1862)",
    description: "A castellated, Gothic-style textile mill on the Augusta Canal, completed in 1882 on the site of the Confederate Powder Works - the only permanent structure the Confederate government ever completed, which turned out nearly three million pounds of gunpowder during the Civil War. The Powder Works' towering obelisk chimney still stands in front of the mill as a memorial. Luminary Lighthouse points out that the mill is said to have been built with bricks salvaged from the Powder Works, and that Augusta was never burned or shelled even though Sherman's march passed close by, and suggests the city's canal, mills and works were pre-existing infrastructure, spared, repurposed and rebranded.",
    source: "Luminary Lighthouse (YouTube): 'The Sibley Mill & Others Popping Up in Augusta Georgia' (2025); Augusta Canal National Heritage Area",
    images: ["https://www.youtube.com/watch?v=EKwHtNTANJg", "https://upload.wikimedia.org/wikipedia/commons/0/06/Sibley_Mill_Photo_1.gif?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-windsor-ruins",
    name: "Windsor Ruins - Port Gibson, Mississippi",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -91.12944, lat: 31.94056 },
    date: 1861,
    displayDate: "1859-1861 CE (burned 1890)",
    description: "Twenty-three Corinthian columns, each more than 40 feet tall, standing in the woods near Port Gibson: all that is left of Windsor, the largest antebellum Greek Revival mansion ever built in Mississippi. Smith Coffee Daniel II finished it in 1861 and died weeks later; the house served Union troops as a hospital and observation post, then burned in 1890 after a guest dropped a cigarette. Filming on site, Luminary Lighthouse notes the crisp, almost new-looking brickwork and the iron capitals said to have been cast in St. Louis and brought down the Mississippi, and says the ruin 'speaks to America being the old world'.",
    source: "Luminary Lighthouse (YouTube): 'Windsor ruins in the sticks of Mississippi' (2026); Mississippi Department of Archives and History",
    images: ["https://www.youtube.com/watch?v=u0MtgHSXtPA", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Windsor_Mansion_ruins%2C_Port_Gibson%2C_Mississippi_LCCN2011635270.tif/lossy-page1-1280px-Windsor_Mansion_ruins%2C_Port_Gibson%2C_Mississippi_LCCN2011635270.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-anamosa-state-penitentiary",
    name: "Anamosa State Penitentiary - Anamosa, Iowa",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -91.291, lat: 42.111 },
    date: 1872,
    displayDate: "1872 CE onward",
    description: "Iowa's 'White Palace of the West' is a prison built from 1872 onward of local limestone in Gothic castle style - towers, battlements, lancet windows and high walls - largely by its own inmates, starting with a small crew of convicts transferred from Fort Madison. Luminary Lighthouse finds the founding story hard to swallow: by the record, 20 convicts, only 16 of them able-bodied, were handed chisels and set to building a castle that then took decades of sections to complete. A companion short gathers castle-style jails, prisons and asylums from six continents and asks why so many look like reinhabited medieval fortresses.",
    source: "Luminary Lighthouse (YouTube): 'Iowa's Correctional Castle' (2026); 'Castles here, castles there, castles errrywhere!' (2026); Iowa Department of Corrections / Anamosa State Penitentiary Museum",
    images: ["https://www.youtube.com/watch?v=wrTMcHmVOGI", "https://www.youtube.com/watch?v=QPUbUFV25Z4", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Anamosa_State_Penitentiary_2.jpg/1280px-Anamosa_State_Penitentiary_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-old-louisiana-state-capitol",
    name: "Old Louisiana State Capitol ('Castle on the River') - Baton Rouge, Louisiana",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -91.18907, lat: 30.44659 },
    date: 1852,
    displayDate: "1847-1852 CE (rebuilt 1882)",
    description: "Baton Rouge's 'Castle on the River' is a Gothic Revival state house by James H. Dakin, completed around 1850-52 on a bluff over the Mississippi. Union troops occupied it during the Civil War, a fire gutted it in 1862, and it was rebuilt in the early 1880s with the cast-iron spiral staircase and stained-glass dome that fill its interior today; Mark Twain mocked it as a sham castle. Visiting in person, Luminary Lighthouse calls it the first castle the host had ever seen with their own eyes, with 'the most insane interior and narrative'.",
    source: "Luminary Lighthouse (YouTube): 'LOUISIANA STATE CASTLE' (2026); Louisiana Secretary of State, Old State Capitol Museum",
    images: ["https://www.youtube.com/watch?v=hcC68kMOZuo", "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Old_Louisiana_state_capitol%2C_west_side.jpg/1280px-Old_Louisiana_state_capitol%2C_west_side.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-washington-national-cathedral",
    name: "Washington National Cathedral - Washington, D.C.",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -77.07083, lat: 38.93056 },
    date: 1907,
    displayDate: "1907-1990 CE",
    description: "The Episcopal Cathedral of St. Peter and St. Paul on Mount St. Alban is the second-largest church building in the United States, an English Gothic design whose foundation stone was laid in 1907 with Theodore Roosevelt present and which was declared finished only in 1990, 83 years later. Luminary Lighthouse reads the 1907 foundation-stone book and finds a good deal already on the grounds: electric lighting being 'more than doubled', a girls' school in a four-and-a-half-storey French Renaissance mansion by 1900, a Celtic Peace Cross from 1898, and St. Alban's Church from 1854. The short asks whether the cathedral was begun on, or around, something older.",
    source: "Luminary Lighthouse (YouTube): 'National Cathedral Washington DC' (2026); Washington National Cathedral, foundation-stone book (1907)",
    images: ["https://www.youtube.com/watch?v=vSpA3w33jaA", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/WashNatCathedralx1.jpg/1280px-WashNatCathedralx1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-us-capitol",
    name: "United States Capitol - Washington, D.C.",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -77.00889, lat: 38.88972 },
    date: 1800,
    displayDate: "1793-1800 CE (rebuilt 1815-1819)",
    description: "George Washington laid the Capitol's cornerstone in a Masonic ceremony in 1793; the building was still unfinished when British troops burned it in August 1814, and the shell was restored and reoccupied by 1819, with the rotunda and first dome completed in the 1820s and the cast-iron dome added in the 1850s and 60s. Luminary Lighthouse reads an 1817 letter from a teacher of architectural drawing complaining about the rebuild - a commissioner ignorant of geometry, a head stonecutter who could not lay out difficult sections, two carvers taking a month over a few leaves, carvings shipped in from Italy - and concludes that a workforce like that could only have touched up something that was already there.",
    source: "Luminary Lighthouse (YouTube): 'Nations Capitol Built from Chaos' (2026); Architect of the Capitol",
    images: ["https://www.youtube.com/watch?v=uX3ukaVhmFM", "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/US_Capitol_east_side.JPG/1280px-US_Capitol_east_side.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-rhode-island-state-house",
    name: "Rhode Island State House - Providence, Rhode Island",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -71.415, lat: 41.83083 },
    date: 1904,
    displayDate: "1895-1904 CE",
    description: "McKim, Mead & White's marble state house on Smith Hill, built 1895-1904, carries one of the largest structural-stone domes in the world, topped by the gilded 'Independent Man'. Luminary Lighthouse's comic 'Getting Melvin Off the Mainstream' series uses it to ask why a state of under half a million people brought in 327,000 cubic feet of Georgia marble and laid 15 million bricks rather than use local stone, and who exactly carved the ceilings.",
    source: "Luminary Lighthouse (YouTube): 'Getting Melvin Off The Mainstream: RI State Capitol' (2026); Rhode Island Department of State",
    images: ["https://www.youtube.com/watch?v=Q2SdL5plaFw", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2021_Rhode_Island_State_House_from_east.jpg/1280px-2021_Rhode_Island_State_House_from_east.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-holy-trinity-madison-avenue",
    name: "Church of the Holy Trinity (Madison Avenue) - Manhattan, New York",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -73.979, lat: 40.752 },
    date: 1874,
    displayDate: "1873-1874 CE (demolished 1890s)",
    description: "A polychrome High Victorian Gothic Episcopal church at Madison Avenue and East 42nd Street, built in 1873-74 for the Rev. Stephen H. Tyng Jr.'s congregation, with a tall corner spire and boldly banded masonry. It stood barely twenty years before the building was given up and demolished in the 1890s, and the site was redeveloped. Luminary Lighthouse notes that it went up in about a year, two years after the first Grand Central Depot opened a block away, that its interior was redone with new mosaics in 1892, and that it was sold for about $900,000 soon afterwards, and asks whether it was really new in 1874 at all.",
    source: "Luminary Lighthouse (YouTube): 'Holy Trinity Church NY...THIS IS NOT NORMAL!!!' (2026); Moses King, 'King's Handbook of New York City' (1893)",
    images: ["https://www.youtube.com/watch?v=wWBF1t13mCU", "https://upload.wikimedia.org/wikipedia/commons/4/48/%28King1893NYC%29_pg366_CHURCH_OF_THE_HOLY_TRINITY%2C_PROTESTANT_EPISCOPAL%2C_MADISON_AVENUE_AND_EAST_42D_STREET.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Dr._Tyng%27s_Church%2C_Madison_Avenue%2C_New_York%2C_from_Robert_N._Dennis_collection_of_stereoscopic_views.jpg/1280px-Dr._Tyng%27s_Church%2C_Madison_Avenue%2C_New_York%2C_from_Robert_N._Dennis_collection_of_stereoscopic_views.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-waldorf-astoria-1893",
    name: "Waldorf-Astoria (1893-1929) - Fifth Avenue, Manhattan, New York",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -73.98556, lat: 40.74833 },
    date: 1893,
    displayDate: "1893-1929 CE",
    description: "Two feuding Astor cousins built two hotels side by side on Fifth Avenue - William Waldorf Astor's Waldorf (1893), on the site of his mansion, and John Jacob Astor IV's taller Astoria (1897) - and joined them into the Waldorf-Astoria, designed by Henry J. Hardenbergh in German Renaissance style with towers, turrets and some 1,300 bedrooms. It was razed in 1929 to make way for the Empire State Building, which went up in just over a year with a mooring mast for airships. Luminary Lighthouse finds the whole sequence - two- and three-year builds, barely three decades of use, a demolition that took months because the materials were so sturdy - hard to believe 'from beginning to end'.",
    source: "Luminary Lighthouse (YouTube): 'Only 32 years it stood' (2026); Museum of the City of New York",
    images: ["https://www.youtube.com/watch?v=ke77tCuPu_E", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/The_Waldorf_and_The_Astoria_Hotels%2C_New_York_City_c1915.jpg/1280px-The_Waldorf_and_The_Astoria_Hotels%2C_New_York_City_c1915.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-cathedral-basilica-philadelphia",
    name: "Cathedral Basilica of Saints Peter and Paul - Philadelphia, Pennsylvania",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -75.1686, lat: 39.9575 },
    date: 1864,
    displayDate: "1846-1864 CE",
    description: "The brownstone mother church of the Archdiocese of Philadelphia, designed by Napoleon LeBrun with a dome and façade by John Notman, was begun in 1846 and dedicated in 1864, its windows famously set high, the story goes, so it could not be stormed by rioters after the anti-Catholic riots of 1844. Luminary Lighthouse quotes an 1860s article describing a 'monster building' that passers-by believed was 'a castle or a fortress', with three storeys underground and walls four feet thick, notes how few construction photographs exist, and argues it was not built in early America as a cathedral, while admitting the channel does not know what it was.",
    source: "Luminary Lighthouse (YouTube): short of 1 March 2026; Archdiocese of Philadelphia",
    images: ["https://www.youtube.com/watch?v=Z4gvLAE0PqM", "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/2013_Cathedral_Basilica_of_Saints_Peter_and_Paul_from_across_the_Benjamin_Franklin_Parkway_2.jpg/1280px-2013_Cathedral_Basilica_of_Saints_Peter_and_Paul_from_across_the_Benjamin_Franklin_Parkway_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-mercer-museum",
    name: "Mercer Museum - Doylestown, Pennsylvania",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -75.12722, lat: 40.30778 },
    date: 1916,
    displayDate: "1913-1916 CE",
    description: "Archaeologist and tile-maker Henry Chapman Mercer built this castle of hand-poured reinforced concrete in Doylestown between 1913 and 1916 to house his collection of pre-industrial tools, after building his concrete home, Fonthill, and the Moravian Pottery and Tile Works the same way. Luminary Lighthouse points to the official story that the work was done by a handful of labourers and a horse named Lucy hoisting the concrete, without conventional blueprints, and pairs it with the Bucks County Courthouse, which the channel says was built in 13 months for a town of 1,600, as more small-town Pennsylvania architecture that 'don't fit'.",
    source: "Luminary Lighthouse (YouTube): 'Doyle Don't Look Like A Doyle!!' (2026); Bucks County Historical Society",
    images: ["https://www.youtube.com/watch?v=Ad8k6ZvmL6Y", "https://upload.wikimedia.org/wikipedia/commons/0/08/MercerMuseum.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-wabash-pittsburgh-terminal",
    name: "Wabash Pittsburgh Terminal - Pittsburgh, Pennsylvania",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -80.0045, lat: 40.441 },
    date: 1904,
    displayDate: "1903-1904 CE (demolished 1950s)",
    description: "Railroad heir George Jay Gould spent a fortune to break the Pennsylvania Railroad's hold on Pittsburgh: a tunnel blasted through Mount Washington, a bridge over the Monongahela, and this eleven-storey, 197-foot Beaux-Arts terminal with a domed tower, designed by Theodore C. Link and opened on 13 April 1904. Four years later the Wabash Pittsburgh Terminal Railway was in receivership; the terminal was gutted by fire in 1946 and demolished in the 1950s. Luminary Lighthouse asks whether all that money was really spent in under a decade, or whether something 'needed to disappear'.",
    source: "Luminary Lighthouse (YouTube): 'Pittsburgh's Disappearing Act' (2026); Library of Congress, Detroit Publishing Co. collection",
    images: ["https://www.youtube.com/watch?v=x3sFuTxBpQA", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/4a12732u.tif/lossy-page1-1280px-4a12732u.tif.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-fort-street-presbyterian-detroit",
    name: "Fort Street Presbyterian Church - Detroit, Michigan",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -83.05391, lat: 42.32758 },
    date: 1855,
    displayDate: "1855 CE (rebuilt after fires of 1876 and 1914)",
    description: "A Gothic Revival limestone church on West Fort Street in downtown Detroit, dedicated in 1855. Fire gutted it in 1876, leaving only, as a newspaper put it, 'cold, gray walls'; it was rebuilt within about a year, burned again in 1914, and was rebuilt once more. Luminary Lighthouse asks how a Gothic church that intricate could be reproduced 'exactly how it was', twice, and counts Detroit as one of many old-world cities of the past.",
    source: "Luminary Lighthouse (YouTube): 'A Tall Tale in Detroit' (2026); Silas Farmer, 'History of Detroit and Michigan' (1884)",
    images: ["https://www.youtube.com/watch?v=QdAAk80qIaA", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Fort_Street_Presbyterian_Church_1.jpg/1280px-Fort_Street_Presbyterian_Church_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://upload.wikimedia.org/wikipedia/commons/3/3e/FARMER%281884%29_Detroit%2C_p649_FORT_STREET_PRESBYTERIAN_CHURCH.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-will-rogers-shrine-of-the-sun",
    name: "Will Rogers Shrine of the Sun - Cheyenne Mountain, Colorado Springs, Colorado",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -104.86222, lat: 38.77222 },
    date: 1937,
    displayDate: "1937 CE",
    description: "A five-storey granite observation tower and chapel high on Cheyenne Mountain above Colorado Springs, built by Broadmoor developer Spencer Penrose as his own mausoleum and rededicated to his friend Will Rogers after the humorist died in a 1935 plane crash in Alaska; Penrose and his wife are entombed there. Luminary Lighthouse cites the official specifications - granite said to come from a single boulder, anchored deep into the mountain with hundreds of thousands of pounds of steel - asks about the Chinese guardian lions at its door, and wonders whether a 'medieval stone fortress' on a mountainside had another purpose.",
    source: "Luminary Lighthouse (YouTube): 'Mountain Mausoleum Monument' (2026); Cheyenne Mountain Zoo / El Pomar Foundation",
    images: ["https://www.youtube.com/watch?v=WUJfy9fP3ug", "https://upload.wikimedia.org/wikipedia/commons/a/ad/Will_Rogers_Shrine_2006-08-05.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-nashville-parthenon",
    name: "The Parthenon (Nashville) - Centennial Park, Nashville, Tennessee",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -86.81333, lat: 36.14972 },
    date: 1897,
    displayDate: "1897 CE (rebuilt in concrete 1920-1931)",
    description: "A full-scale replica of the Athenian Parthenon built for the 1897 Tennessee Centennial Exposition, when Nashville styled itself the 'Athens of the South'. Like the fair's other buildings it was officially temporary - plaster, wood and brick - but it was kept, then rebuilt in permanent concrete on the same footprint between 1920 and 1931; it now houses a 42-foot Athena. Luminary Lighthouse compares photographs of the 'temporary' and 'permanent' versions, argues the details do not match the story, and suggests the stone Parthenon was already there. The same video looks at the Tennessee State Capitol, whose architect William Strickland is entombed in its walls.",
    source: "Luminary Lighthouse (YouTube): 'Fake or nahhhh?! Nashville Edition' (2025); 'Tennessee Centennial Exposition 1897' (2024); Metro Nashville Parks, The Parthenon",
    images: ["https://www.youtube.com/watch?v=VBNDgiEWgAI", "https://www.youtube.com/watch?v=PNPZXmhr0v4", "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Parthenon_Nashville.png/1280px-Parthenon_Nashville.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-worlds-columbian-exposition",
    name: "World's Columbian Exposition & Palace of Fine Arts - Jackson Park, Chicago, Illinois",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -87.58278, lat: 41.79056 },
    date: 1893,
    displayDate: "1893 CE",
    description: "Chicago's 1893 World's Fair raised the 'White City' in Jackson Park in about two years: some 200 neoclassical buildings laid out by Daniel Burnham and Frederick Law Olmsted around the Court of Honor, including the Manufactures and Liberal Arts Building, then the largest roofed building in the world. Officially almost all of it was temporary 'staff', plaster and fibre over timber frames, and most of it was lost to fire or demolition; the Palace of Fine Arts, rebuilt in stone, survives as the Museum of Science and Industry (pinned here). The fair is a central case for old-world researchers, and Luminary Lighthouse keeps returning to it, asking of the photographs 'Does this look temporary to you?' and, in a long Galveston episode, comparing the Manufactures Building to 'an Atlantean structure'.",
    source: "Luminary Lighthouse (YouTube): 'Chicago's World Fair of 1893' (2024); 'N.N.U.T.S. PT1 Climate or Conspiracy' (2024); 'Official Views of the World's Columbian Exposition' (1893)",
    images: ["https://www.youtube.com/watch?v=zuluHKlSN4k", "https://www.youtube.com/watch?v=yR6GaahAShE", "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/The_Court_Of_Honor_%E2%80%94_Official_Views_Of_The_World%27s_Columbian_Exposition_%E2%80%94_15.jpg/1280px-The_Court_Of_Honor_%E2%80%94_Official_Views_Of_The_World%27s_Columbian_Exposition_%E2%80%94_15.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Museum_of_Science_and_Industry_%28Chicago%29.jpg/1280px-Museum_of_Science_and_Industry_%28Chicago%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-old-capitol-milledgeville",
    name: "Old State Capitol (Milledgeville) - Milledgeville, Georgia",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -83.22459, lat: 33.07872 },
    date: 1807,
    displayDate: "1805-1807 CE (rebuilt after 1941 fire)",
    description: "Georgia's capitol from 1807 to 1868 was a battlemented, pointed-arched Gothic Revival brick fortress without a dome, often called one of the earliest Gothic Revival public buildings in the United States; Georgia voted to secede in its legislative hall in 1861. After the war the capital moved to Atlanta, and the building now belongs to Georgia Military College, rebuilt after a 1941 fire. Luminary Lighthouse contrasts its castle look with a town the channel says had about a thousand people, then follows the legislature to Atlanta, where it met in an existing city hall and an opera house until the domed capitol of 1885-89 was finished. The same short covers Kansas City's Convention Hall, which burned in 1900 and was rebuilt in 90 days.",
    source: "Luminary Lighthouse (YouTube): 'THAT DONT FIT!! KC & GEORGIA!' (2026); Georgia Military College / Old Capital Museum",
    images: ["https://www.youtube.com/watch?v=XDvw6ezTpW8", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Old_State_Capitol%2C_Milledgeville_%28Baldwin_County%2C_Georgia%29.jpg/1280px-Old_State_Capitol%2C_Milledgeville_%28Baldwin_County%2C_Georgia%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-utah-state-hospital",
    name: "Utah State Hospital (Territorial Insane Asylum) - Provo, Utah",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -111.63444, lat: 40.23417 },
    date: 1885,
    displayDate: "1885 CE",
    description: "The Territorial Insane Asylum opened in Provo in 1885, eleven years before Utah became a state. Luminary Lighthouse reads the hospital's own history: buildings meant for about 250 people that held more than 1,100 by the 1940s and around 1,500 at the 1955 peak; a 'Board of Insanity' made up of the governor, treasurer and auditor; commitments for reasons such as 'reading novels', 'overwork' and 'girl trouble'; and 474 patients buried in graves whose names are known but whose locations are not. The channel deliberately sets aside whether the building pre-existed - 'the pattern matters' - and sees the same pattern in early institutions across America.",
    source: "Luminary Lighthouse (YouTube): 'Utah's Unmarked Graves' (2026); Utah State Hospital history",
    images: ["https://www.youtube.com/watch?v=0pYFOIFs2w0", "https://thumb.wikimedia.org/wikipedia/en/thumb/9/9b/Utah_State_Hospital_logo.jpg/330px-Utah_State_Hospital_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-flood-mansion",
    name: "James C. Flood Mansion - Nob Hill, San Francisco, California",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -122.41138, lat: 37.79201 },
    date: 1886,
    displayDate: "1886 CE",
    description: "Silver baron James C. Flood's brownstone townhouse at 1000 California Street, finished in 1886, was the first brownstone building west of the Mississippi and the only Nob Hill mansion to come through the 1906 earthquake and fire standing; it is now the Pacific-Union Club. Luminary Lighthouse starts from a 1940s newspaper report of a 'mysterious subterranean tunnel' found beneath Nob Hill linking the sites of the old Bonanza King mansions, asks why the article called it 'ancient', questions how intact the mansion really was after 1906, and adds Flood's 45,000-square-foot estate at Menlo Park, built when the town had under a hundred residents - all explained, as so often, by 'the gold rush'.",
    source: "Luminary Lighthouse (YouTube): 'THAT DON'T FIT GOLD RUSH EDITION' (2026); National Park Service, National Historic Landmarks",
    images: ["https://www.youtube.com/watch?v=PEoBxTrK-Nw", "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/James_C._Flood_Mansion_in_July_2021-01455.jpg/330px-James_C._Flood_Mansion_in_July_2021-01455.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-palacio-monroe",
    name: "Palácio Monroe - Rio de Janeiro, Brazil",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -43.17568, lat: -22.9109 },
    date: 1904,
    displayDate: "1904 (St. Louis) / 1906 (Rio); demolished 1976",
    description: "Brazil's pavilion at the 1904 Louisiana Purchase Exposition in St. Louis won a gold medal for its architecture - and then, unlike almost every other 'temporary' world's-fair palace, it was dismantled, shipped to Rio de Janeiro and rebuilt at the end of the new Avenida Central, opening in 1906 as the Palácio Monroe. It housed Brazil's Congress and then the Senate until 1960, and was demolished in 1976 despite public protest. Luminary Lighthouse asks why a 'pavilion' with a 135-foot central dome and 36 columns was built for a seven-month fair, and suggests the relocation story may cover what was really being shipped. A companion short looks at the Avenida Central itself, said to have been lined with 30 finished buildings in 20 months.",
    source: "Luminary Lighthouse (YouTube): 'St. Louis Pavilion 2 Brazilian Palace' (2026); 'Brazils Atlantean Avenue' (2026); Louisiana Purchase Exposition records (1904)",
    images: ["https://www.youtube.com/watch?v=aC8W8Xz4COM", "https://www.youtube.com/watch?v=vobpgxRGc1Y", "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Pal%C3%A1cio_Monroe_%280074050cx006e007-01%29.jpg/1280px-Pal%C3%A1cio_Monroe_%280074050cx006e007-01%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-palacetes-prates",
    name: "Palacetes Prates - Vale do Anhangabaú, São Paulo, Brazil",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -46.63674, lat: -23.54552 },
    date: 1914,
    displayDate: "Early 1910s (demolished by the 1950s)",
    description: "Two identical Beaux-Arts palaces that framed the Vale do Anhangabaú in central São Paulo, built in the early 1910s for the Count of Prates; one was leased to the city as its council chamber and town hall. Both were gone by the 1950s, replaced by office towers. Luminary Lighthouse notes that even Brazilian researchers cannot agree on when they were built or by whom - one study is titled, in effect, 'two palaces, many authors' - and that the count's interests ran from banking and railways to shipping, warehouses and real estate, which the channel calls a 'convenient origin story' for buildings of this quality.",
    source: "Luminary Lighthouse (YouTube): 'Sao Paulo's Palaces... and bad accents!' (2026); Arquivo Histórico de São Paulo",
    images: ["https://www.youtube.com/watch?v=QW6y9GfEjtA", "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Palacetes_Prates_vistos_do_Teatro_S%C3%A3o_Jos%C3%A9%2C_1910s.jpg/1280px-Palacetes_Prates_vistos_do_Teatro_S%C3%A3o_Jos%C3%A9%2C_1910s.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-las-lajas-sanctuary",
    name: "Las Lajas Sanctuary - Ipiales, Colombia",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -77.586, lat: 0.8055 },
    date: 1949,
    displayDate: "1916-1949 CE",
    description: "A neo-Gothic basilica built straight out of the wall of the Guáitara River canyon near Ipiales, joined to the opposite cliff by a bridge, over the rock where an image of the Virgin is said to have appeared in 1754. Earlier chapels stood on the spot; the present church was begun in 1916 and completed in 1949. Luminary Lighthouse recounts its official story of lost and replaced plans, redesigns and multiple builders over three decades, and sees in it the work of a sophisticated worldwide civilization, perhaps several layered ones, while conceding 'I do not know what I'm talking about'.",
    source: "Luminary Lighthouse (YouTube): 'IN AMERICA?!?!? How has this been so hidden from us!' (2026); Basílica de Nuestra Señora del Rosario de Las Lajas",
    images: ["https://www.youtube.com/watch?v=yuYOG-qwQVQ", "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_26-27_HDR.JPG/1280px-Santuario_de_Las_Lajas%2C_Ipiales%2C_Colombia%2C_2015-07-21%2C_DD_26-27_HDR.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-santa-lucia-hill",
    name: "Santa Lucía Hill - Santiago, Chile",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -70.644, lat: -33.44 },
    date: 1872,
    displayDate: "1872 CE",
    description: "A rocky hill in the centre of Santiago - Huelén to the Mapuche, at whose foot Pedro de Valdivia founded the city in 1541 - that served as a fort, quarry, dump and cemetery before Intendant Benjamín Vicuña Mackenna turned it into a terraced park in 1872, with stairways, fountains, balustrades and castle-like façades. Luminary Lighthouse reads the site's own figures - main works done in three months, more than 2,000 steps, 102 gardens, 31 statues and 18,000 cartloads of soil, with about 60 prison labourers, in a city short of water and money - and asks how.",
    source: "Luminary Lighthouse (YouTube): 'South America keeps on giving!!' (2026); Municipalidad de Santiago",
    images: ["https://www.youtube.com/watch?v=ktK9t-ed88E", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Cerro_Santa_Luc%C3%ADa_desde_el_Cerro_San_Crist%C3%B3bal.jpg/1280px-Cerro_Santa_Luc%C3%ADa_desde_el_Cerro_San_Crist%C3%B3bal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-bonsecours-market",
    name: "Bonsecours Market - Old Montreal, Quebec, Canada",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -73.55139, lat: 45.50889 },
    date: 1847,
    displayDate: "1844-1847 CE",
    description: "A long, domed neoclassical market hall on the Montreal waterfront, opened in 1847 and modelled on Dublin's Custom House; it housed the Parliament of the Province of Canada for a session in 1849 and Montreal's city hall until the 1870s. Luminary Lighthouse reads an 1880s guidebook describing it as one of the largest markets in the world, with police facilities and a 3,000-seat concert hall, built in three years when Montreal had about 45,000 people, and contrasts it with the city's later City Hall, which took six years, burned in 1922 and had its tower rebuilt.",
    source: "Luminary Lighthouse (YouTube): 'Montreal, according to an 1880s book!' (2026); Ville de Montréal, Vieux-Montréal heritage records",
    images: ["https://www.youtube.com/watch?v=gMlMMRxj9QM", "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/March%C3%A9_Bonsecours_in_Old_Montreal.jpg/1280px-March%C3%A9_Bonsecours_in_Old_Montreal.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-garden-palace-sydney",
    name: "Garden Palace - Royal Botanic Garden, Sydney, Australia",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: 151.21293, lat: -33.8646 },
    date: 1879,
    displayDate: "1879 CE (burned 1882)",
    description: "Built for the 1879 Sydney International Exhibition, the Garden Palace was a vast domed exhibition hall designed by James Barnet and raised in only eight months, its builders working through the night under imported electric lights. Three years later, in September 1882, it burned to the ground in a few hours, taking irreplaceable colonial records and Aboriginal artefacts with it. Filming in Australia, Luminary Lighthouse sets it beside Sydney's earlier Intercolonial Exhibition Building and Melbourne's surviving Royal Exhibition Building to argue that 'the continent is the answer': grand exhibition palaces in colonies founded only a few generations earlier.",
    source: "Luminary Lighthouse (YouTube): 'THE CONTINENT IS THE ANSWER!!' (2026); Royal Botanic Garden Sydney / Museum of Applied Arts and Sciences",
    images: ["https://www.youtube.com/watch?v=sV_EV8Tbn04", "https://upload.wikimedia.org/wikipedia/commons/0/0d/Garden_Palace_Sydney_1879.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "https://upload.wikimedia.org/wikipedia/commons/4/4a/The_Australian_International_Exhibition_Building_at_Sydney._Engraving_c1879.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-alexandra-palace",
    name: "Alexandra Palace - London, England",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -0.13083, lat: 51.59417 },
    date: 1873,
    displayDate: "1873 CE (rebuilt 1875)",
    description: "North London's 'People's Palace', designed by John Johnson and Alfred Meeson, opened on 24 May 1873 and burned down sixteen days later. It was rebuilt within two years, reopening in 1875 with a great hall, concert organ and its own railway station, and in 1936 it became the birthplace of BBC television. Luminary Lighthouse opens a short on the 'build, destroy, rebuild' cycle with it, alongside Prague's National Theatre, burned weeks after its 1881 opening and rebuilt, and Vienna's Ringtheater, and asks why photographs of the burned palace show green grass, standing trees and unscorched timber.",
    source: "Luminary Lighthouse (YouTube): 'Build. Destroy. Rebuild!!' (2026); Alexandra Palace Trust",
    images: ["https://www.youtube.com/watch?v=_HQkgp5t1kM", "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/APalace_1.jpg/1280px-APalace_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-scott-monument",
    name: "Scott Monument - Edinburgh, Scotland",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -3.19328, lat: 55.95242 },
    date: 1846,
    displayDate: "1840-1846 CE",
    description: "A 200-foot Victorian Gothic spire of sandstone, blackened by Victorian soot, in Princes Street Gardens, built 1840-1846 to the design of the self-taught joiner George Meikle Kemp, who drowned in the Union Canal before it was finished; it is the second-largest monument to a writer in the world. Luminary Lighthouse sets it beside the Cargill Monument in Dunedin, Oxford's Martyrs' Memorial and the Wallace Monument as more Gothic towers that 'don't fit' their stories.",
    source: "Luminary Lighthouse (YouTube): 'THAT DONT FIT! (Scotland & England monuments)' (2026); City of Edinburgh Council",
    images: ["https://www.youtube.com/watch?v=Z1-3e4JmVXs", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Scott_monument_%284792908988%29.jpg/1280px-Scott_monument_%284792908988%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-st-vincent-street-church",
    name: "St Vincent Street Church - Glasgow, Scotland",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -4.26542, lat: 55.86239 },
    date: 1859,
    displayDate: "1857-1859 CE",
    description: "Alexander 'Greek' Thomson's masterpiece: an Ionic temple raised on a massive stone podium cut into a steep Glasgow hillside, with a tower mixing Greek, Egyptian and Near Eastern motifs, built 1857-1859 for a United Presbyterian congregation and the only one of Thomson's three great churches still intact. Luminary Lighthouse points to the undercroft and the entrances on different levels - a basement on one side, a full storey on the other - argues that the hill does not explain them, and concludes 'it's just not a church': the building was inhabited and given whatever name was needed.",
    source: "Luminary Lighthouse (YouTube): 'WHAT'N THE HELL' (2026); Historic Environment Scotland (Category A listing)",
    images: ["https://www.youtube.com/watch?v=hkyW8ddjirA", "https://upload.wikimedia.org/wikipedia/commons/c/cd/StVincentStreetChurchGlasgow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-victoria-terrasse-oslo",
    name: "Victoria Terrasse - Oslo, Norway",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: 10.72861, lat: 59.91417 },
    date: 1890,
    displayDate: "1884-1890 CE",
    description: "A monumental block of apartments in central Oslo, built in the 1880s on a ridge blasted out of the bedrock, with turrets and Renaissance-revival façades. During the German occupation it became the Gestapo's headquarters and was bombed by the RAF in 1944; it now houses Norway's Ministry of Foreign Affairs. Luminary Lighthouse treats Oslo as mud-flood territory - entrances at several levels, as if built for the ground to change, and an archaeological study reporting five layers of buried road surfaces - and wonders whether the wartime bombing destroyed evidence along with its targets.",
    source: "Luminary Lighthouse (YouTube): 'Oslo's Mud Flood & Moorish Connections!!' (2026); Norwegian Directorate for Cultural Heritage",
    images: ["https://www.youtube.com/watch?v=xAAF2aWDyT0", "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Victoria_terrasse%2C_Oslo.jpg/1280px-Victoria_terrasse%2C_Oslo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-la-plata-cathedral",
    name: "Cathedral of La Plata - La Plata, Argentina",
    category: "Old World Structures",
    categories: ["Old World Structures", "Religion"],
    type: "Point",
    coordinates: { lng: -57.95611, lat: -34.92278 },
    date: 1884,
    displayDate: "1884-1932 CE (spires 1999)",
    description: "La Plata, the planned capital of Buenos Aires Province, was founded in 1882 and rose, as one account put it, 'as if by magic' from open pampa: a grid of palaces, plazas and diagonal avenues. Its neo-Gothic cathedral, modelled on Amiens and Cologne, had its cornerstone laid in 1884, was consecrated in 1932 and only received its spires in 1999. Luminary Lighthouse reads period sources claiming 30,000 people and 3,000 brick and stone houses within three years, roughly $40 million in public buildings, and a university and museum that 'arose' within five, followed by a crash in the 1890s that left the city looking like a ghost town, which the channel suggests may have been the reset.",
    source: "Luminary Lighthouse (YouTube): 'La Platta, Magic City' (2026); Municipalidad de La Plata",
    images: ["https://www.youtube.com/watch?v=0z_xS-FMjVk", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Frente_Iglesia_Catedral_desde_Plaza_Moreno.JPG/1280px-Frente_Iglesia_Catedral_desde_Plaza_Moreno.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  },
  {
    id: "structure-argentine-national-congress",
    name: "Palace of the Argentine National Congress - Buenos Aires, Argentina",
    category: "Old World Structures",
    type: "Point",
    coordinates: { lng: -58.39258, lat: -34.60965 },
    date: 1906,
    displayDate: "1898-1906 CE",
    description: "Vittorio Meano's Greco-Roman palace for Argentina's Congress, crowned by a bronze-clad dome some 80 metres high, was built 1898-1906 and not formally completed until 1946; Meano was murdered in 1904, before it opened. Luminary Lighthouse calls Buenos Aires an old-world city that 'needs more love', pointing to the Palace of Running Waters, a waterworks wrapped in 300,000 ceramic tiles, the Dante-themed Palacio Barolo, and a 1970s photograph in which the Congress already looks ancient, and asks how so much was built in thirty or forty years.",
    source: "Luminary Lighthouse (YouTube): 'Argentina Needs More Old World Love!!' (2026); Honorable Congreso de la Nación Argentina",
    images: ["https://www.youtube.com/watch?v=XbJyRfv0VJ4", "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Palacio_del_Congreso_de_la_Naci%C3%B3n_Argentina_%282014%29.JPG/330px-Palacio_del_Congreso_de_la_Naci%C3%B3n_Argentina_%282014%29.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail"],
    submitterName: "Luminary Lighthouse",
    socialLink: "https://www.youtube.com/@LuminaryLighthouse"
  }
];
