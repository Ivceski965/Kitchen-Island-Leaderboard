// Add or edit players here. Order does NOT matter: the page ranks everyone automatically.
// Keep a comma after every player except the last one.
// Optional extras go inside the braces, before the closing }:
//   "retired": true          -> red RETIRED badge
//   "tag": "winner"          -> purple 👑 Event Winner
//   "tag": "attendee"        -> purple 🎟️ Event Attendee
//   "tag": "staff"           -> blue 🛠️ Northwood Staff
const PLAYERS = [
  {"player": "piñata", "kills": 31105, "rounds": 9158, "deaths": 10387, "xp": 14648693, "level": 1465, "tag": "winner"}, 
  {"player": "minionbob", "kills": 27445, "rounds": 7346, "deaths": 11949, "xp": 11535406, "level": 1154}, //update
  {"player": "NQ", "kills": 25125, "rounds": 9274, "deaths": 12978, "xp": 9283787, "level": 929}, //update
  {"player": "CADAVER", "kills": 17740, "rounds": 4476, "deaths": 3937, "xp": 8445456, "level": 845, "retired": true}, 
  {"player": "Lunar (Citizen)", "kills": 20076, "rounds": 6479, "deaths": 6382, "xp": 9092366, "level": 910},
  {"player": "Sleepy T", "kills": 20782, "rounds": 7974, "deaths": 11850, "xp": 10130817, "level": 1014, "tag": "attendee"}, //update
  {"player": "Ivceski965", "kills": 19271, "rounds": 7274, "deaths": 9368, "xp": 7942036, "level": 795},
  {"player": "AnarchyzZ", "kills": 17107, "rounds": 7135, "deaths": 7494, "xp": 7034510, "level": 704, "retired": true, "tag": "winner"}, 
  {"player": "Chibiusagi", "kills": 17018, "rounds": 9051, "deaths": 21302, "xp": 6088256, "level": 609}, 
  {"player": "JOHN", "kills": 16120, "rounds": 5873, "deaths": 11937, "xp": 6363478, "level": 637},
  {"player": "StandingTrain", "kills": 17245, "rounds": 4530, "deaths": 6714, "xp": 5114237, "level": 512, "tag": "attendee"}, //update
  {"player": "Cheeto", "kills": 14889, "rounds": 5323, "deaths": 7809, "xp": 5853892, "level": 586},
  {"player": "coltmp4", "kills": 13519, "rounds": 5400, "deaths": 8895, "xp": 5905319, "level": 591},
  {"player": "GoldenGrave2025", "kills": 13449, "rounds": 4120, "deaths": 8217, "xp": 5083872, "level": 509},
  {"player": "Qwuetsy", "kills": 13494, "rounds": 5218, "deaths": 5843, "xp": 5361786, "level": 537},
  {"player": "Mr. Strawberry", "kills": 16735, "rounds": 5559, "deaths": 10325, "xp": 6359589, "level": 636}, //Update
  {"player": "MRBUNGLE", "kills": 11266, "rounds": 2669, "deaths": 2122, "xp": 5084877, "level": 600, "retired": true}, 
  {"player": "Mr Cookie", "kills": 10756, "rounds": 5560, "deaths": 10389, "xp": 4622403, "level": 463},
  {"player": "Dorky", "kills": 10538, "rounds": 4815, "deaths": 4264, "xp": 4746326, "level": 475}, 
  {"player": "puaggy", "kills": 11527, "rounds": 4499, "deaths": 6709, "xp": 4430398, "level": 444}, //update
  {"player": "C.A.S.S.I.E. \"Ra", "kills": 9620, "rounds": 4601, "deaths": 6343, "xp": 4588564, "level": 459},
  {"player": "NE0N", "kills": 9036, "rounds": 4169, "deaths": 6362, "xp": 4945111, "level": 495}, //UPDATE
  {"player": "Awaremez", "kills": 9322, "rounds": 3459, "deaths": 4262, "xp": 4629297, "level": 463},
  {"player": "bosh", "kills": 8599, "rounds": 3612, "deaths": 2956, "xp": 3141494, "level": 315, "retired": true},
  {"player": "Night", "kills": 8447, "rounds": 2742, "deaths": 6082, "xp": 2742314, "level": 274},
  {"player": "Dabudebu", "kills": 10455, "rounds": 2724, "deaths": 7531, "xp": 3938026, "level": 394},
  {"player": "fluffypotato", "kills": 8721, "rounds": 2595, "deaths": 5446, "xp": 2438024, "level": 244}, 
  {"player": "IHATEMYNAME", "kills": 7845, "rounds": 6133, "deaths": 10987, "xp": 2390168, "level": 240},
  {"player": "business monke", "kills": 7507, "rounds": 4885, "deaths": 6810, "xp": 3011794, "level": 302},
  {"player": "Grapefruit", "kills": 8125, "rounds": 3647, "deaths": 4733, "xp": 3755509, "level": 376}, 
  {"player": ":)", "kills": 7105, "rounds": 2497, "deaths": 4277, "xp": 2113871, "level": 212},
  {"player": "iquov", "kills": 7971, "rounds": 2754, "deaths": 3537, "xp": 3701409, "level": 371},
  {"player": "Grandwizardmar", "kills": 6268, "rounds": 1744, "deaths": 3670, "xp": 2647991, "level": 265},
  {"player": "RADIODEMON", "kills": 6148, "rounds": 2432, "deaths": 5219, "xp": 2085168, "level": 209},
  {"player": "wizbuck", "kills": 14553, "rounds": 2747, "deaths": 3344, "xp": 5232609, "level": 524, "tag": "winner"}, //update
  {"player": "Timur Titan", "kills": 5662, "rounds": 6820, "deaths": 8602, "xp": 1941030, "level": 195}, //update
  {"player": "brochacho", "kills": 5420, "rounds": 2176, "deaths": 3570, "xp": 1945273, "level": 195},
  {"player": "Visi", "kills": 5209, "rounds": 3939, "deaths": 4623, "xp": 3026660, "level": 303}, //update
  {"player": "MIGUEL", "kills": 5909, "rounds": 3536, "deaths": 4620, "xp": 2819301, "level": 282},
  {"player": "David Martinez", "kills": 4692, "rounds": 2823, "deaths": 5745, "xp": 1718867, "level": 172},
  {"player": "Lime", "kills": 4587, "rounds": 4563, "deaths": 4932, "xp": 5367651, "level": 537},
  {"player": "Sterling", "kills": 4573, "rounds": 3040, "deaths": 4018, "xp": 2122422, "level": 213},
  {"player": "Moddogski", "kills": 4127, "rounds": 3988, "deaths": 5723, "xp": 1878358, "level": 188},
  {"player": "ExtraRares", "kills": 5064, "rounds": 2232, "deaths": 4757, "xp": 2475571, "level": 248}, 
  {"player": "Luxxy", "kills": 4377, "rounds": 1697, "deaths": 2811, "xp": 1848502, "level": 244}, //update
  {"player": "IVCESKI", "kills": 5903, "rounds": 1207, "deaths": 1459, "xp": 2436646, "level": 207, "tag": "staff"}, 
  {"player": "Booonaana", "kills": 3658, "rounds": 1950, "deaths": 4017, "xp": 1496025, "level": 150},
  {"player": "Tmouse", "kills": 3535, "rounds": 1411, "deaths": 3068, "xp": 1131676, "level": 114},
  {"player": "DuckDucer", "kills": 3505, "rounds": 1692, "deaths": 3798, "xp": 1527802, "level": 153},
  {"player": "Silver Surfer", "kills": 3481, "rounds": 1963, "deaths": 3614, "xp": 1393085, "level": 140},
  {"player": "Bean", "kills": 3451, "rounds": 1336, "deaths": 2070, "xp": 1707196, "level": 171},
  {"player": "Ess/Splitcolor", "kills": 3381, "rounds": 2085, "deaths": 4434, "xp": 1239507, "level": 124},
  {"player": "Pib", "kills": 3147, "rounds": 1528, "deaths": 3475, "xp": 1154786, "level": 116},
  {"player": "tonycliftonshade", "kills": 2726, "rounds": 571, "deaths": 787, "xp": 1350115, "level": 136, "retired": true},
  {"player": "diamondguy", "kills": 2396, "rounds": 1532, "deaths": 1844, "xp": 825908, "level": 83, "retired": true},
  {"player": "Zork", "kills": 2358, "rounds": 840, "deaths": 1626, "xp": 1077078, "level": 108},
  {"player": "Synthetic", "kills": 2341, "rounds": 952, "deaths": 2252, "xp": 924869, "level": 93},
  {"player": "Purify", "kills": 2340, "rounds": 1022, "deaths": 1107, "xp": 1080986, "level": 109},
  {"player": "Mastooper", "kills": 2390, "rounds": 2071, "deaths": 3102, "xp": 1148620, "level": 115}, //update
  {"player": "Blue Sparrow", "kills": 2171, "rounds": 678, "deaths": 1702, "xp": 755460, "level": 76},
  {"player": "Scratcher", "kills": 2051, "rounds": 1516, "deaths": 3042, "xp": 773895, "level": 90},
  {"player": "knucklehead", "kills": 2908, "rounds": 935, "deaths": 1304, "xp": 1064449, "level": 107}, //Update
  {"player": "Sikmatan", "kills": 1834, "rounds": 928, "deaths": 1986, "xp": 738910, "level": 74},
  {"player": "Barney", "kills": 1766, "rounds": 890, "deaths": 1414, "xp": 605618, "level": 61},
  {"player": "Manhole", "kills": 1723, "rounds": 990, "deaths": 1623, "xp": 734813, "level": 74},
  {"player": "yteg", "kills": 1742, "rounds": 1146, "deaths": 2478, "xp": 660215, "level": 67}, 
  {"player": "Burkey658", "kills": 1677, "rounds": 1930, "deaths": 3050, "xp": 731410, "level": 74},
  {"player": "naydoe", "kills": 1648, "rounds": 1610, "deaths": 3306, "xp": 625927, "level": 63},
  {"player": "ᓚᘏᗢ Lobb", "kills": 1530, "rounds": 779, "deaths": 1136, "xp": 655113, "level": 66},
  {"player": "Lain", "kills": 1454, "rounds": 821, "deaths": 2138, "xp": 493255, "level": 50},
  {"player": "Kirby", "kills": 2157, "rounds": 1131, "deaths": 2802, "xp": 581388, "level": 59}, //update
  {"player": "Dundee", "kills": 1389, "rounds": 687, "deaths": 1685, "xp": 563562, "level": 57},
  {"player": "SableV6", "kills": 1325, "rounds": 866, "deaths": 1229, "xp": 648287, "level": 65},
  {"player": "Godseeker Yhar", "kills": 1294, "rounds": 801, "deaths": 1863, "xp": 669716, "level": 67},
  {"player": "bisha53", "kills": 1252, "rounds": 779, "deaths": 1561, "xp": 607180, "level": 61},
  {"player": "Matt", "kills": 1234, "rounds": 468, "deaths": 423, "xp": 543974, "level": 55},
  {"player": "wafffles", "kills": 1207, "rounds": 1085, "deaths": 1685, "xp": 568952, "level": 57},
  {"player": "bobert", "kills": 1111, "rounds": 1259, "deaths": 2415, "xp": 418962, "level": 42},
  {"player": "simall", "kills": 7381, "rounds": 3696, "deaths": 7037, "xp": 2567534, "level": 257}, 
  {"player": "Ducky [Vox]", "kills": 4689, "rounds": 1717, "deaths": 1748, "xp": 2339484, "level": 234}, 
  {"player": "dogey", "kills": 5669, "rounds": 1403, "deaths": 2720, "xp": 2582682, "level": 259}, 
  {"player": "Finn", "kills": 5768, "rounds": 2963, "deaths": 3807, "xp": 2106257, "level": 211}, 
  {"player": "malum", "kills": 8770, "rounds": 2473, "deaths": 4102, "xp": 3155432, "level": 316}, //update
];
