// =========================================================================
// 4. HOUSE & BEDROOM LEVEL DATA (Multi-Room Horizontal & Vertical World)
// =========================================================================
const levels = [
  {
    id: 1,
    name: 'Living Room',
    rooms: [
      { name: 'Living Room', start: 0, end: 960, wall: '#f3e7ce', trim: '#e2d0b0' },
      { name: 'Hallway', start: 960, end: 1920, wall: '#eae2d3', trim: '#d6c8b2' },
      { name: 'Dining Area', start: 1920, end: 2880, wall: '#f1e1c8', trim: '#dcc49e' },
      { name: 'Window Nook', start: 2880, end: 3840, wall: '#e8eee5', trim: '#ccd7c6' }
    ],
    platforms: [
      { x: 0, y: FLOOR_Y, w: WORLD_W, h: 120, type: 'floor' },
      // Living Room
      { x: 160, y: 720, w: 150, h: 24, type: 'armchair', seatH: 76 },
      { x: 150, y: 650, w: 36, h: 74, type: 'armchair_back' },
      { x: 400, y: 685, w: 230, h: 26, type: 'sofa', seatH: 109 },
      { x: 680, y: 580, w: 140, h: 20, type: 'window_ledge' },
      { x: 440, y: 520, w: 160, h: 18, type: 'picture_frame' },
      { x: 160, y: 480, w: 200, h: 18, type: 'bookshelf' },
      { x: 160, y: 390, w: 200, h: 18, type: 'bookshelf' },
      // Hallway
      { x: 980, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 1180, y: 690, w: 120, h: 18, type: 'chair_seat' },
      { x: 1360, y: 570, w: 180, h: 18, type: 'bookshelf' },
      { x: 1360, y: 470, w: 180, h: 18, type: 'bookshelf' },
      { x: 1600, y: 620, w: 150, h: 18, type: 'picture_frame' },
      { x: 1780, y: 330, w: 140, h: 24, type: 'door_frame', height: 490 },
      { x: 1500, y: 310, w: 200, h: 18, type: 'shelf_high' },
      // Dining Area
      { x: 2020, y: 710, w: 90, h: 16, type: 'chair_seat' },
      { x: 2150, y: 620, w: 280, h: 22, type: 'dining_table' },
      { x: 2470, y: 710, w: 90, h: 16, type: 'chair_seat' },
      { x: 2580, y: 530, w: 160, h: 20, type: 'window_ledge' },
      { x: 2240, y: 440, w: 170, h: 18, type: 'picture_frame' },
      { x: 2010, y: 360, w: 180, h: 18, type: 'shelf_high' },
      { x: 2440, y: 330, w: 180, h: 18, type: 'shelf_high' },
      // Kitchen & Window Nook
      { x: 2860, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 3060, y: 640, w: 220, h: 24, type: 'cabinet' },
      { x: 3330, y: 540, w: 150, h: 18, type: 'shelf_high' },
      { x: 3140, y: 430, w: 160, h: 18, type: 'shelf_high' },
      { x: 3500, y: 630, w: 200, h: 22, type: 'window_ledge' },
      { x: 3520, y: 390, w: 230, h: 26, type: 'goal_perch' }
    ],
    decorWindows: [
      { x: 650, y: 340, w: 200, h: 240, blindTone: 'cream', blindSpeed: 1.1, blindPhase: 0.2 },
      { x: 2550, y: 290, w: 220, h: 240, blindTone: 'white', blindSpeed: 1.25, blindPhase: 1.8 },
      { x: 3470, y: 380, w: 260, h: 250, blindTone: 'cream', blindSpeed: 1.35, blindPhase: 3.1 }
    ],
    decorPlants: [
      { x: 80, y: FLOOR_Y }, { x: 910, y: FLOOR_Y },
      { x: 1960, y: FLOOR_Y }, { x: 2790, y: FLOOR_Y },
      { x: 3390, y: FLOOR_Y }
    ],
    milletCoords: [
      [230, 685], [460, 648], [520, 648], [580, 648],
      [750, 540], [750, 395], [520, 480], [220, 440], [300, 440],
      [260, 350], [360, 780],
      [1050, 315], [1000, 315], [1100, 315],
      [1240, 650], [1410, 530], [1490, 530],
      [1450, 430], [1670, 580], [1850, 285],
      [1560, 270], [1640, 270],
      [2065, 670], [2220, 580], [2290, 580], [2360, 580],
      [2515, 670], [2660, 490], [2660, 345], [2325, 400],
      [2100, 320], [2530, 290],
      [2930, 315], [3120, 600], [3210, 600],
      [3405, 500], [3220, 390], [3560, 590], [3640, 590]
    ],
    enemies: [
      { x: 520, y: FLOOR_Y - 18, vx: 86, r: 18, minX: 330, maxX: 880 },
      { x: 1260, y: FLOOR_Y - 18, vx: -96, r: 18, minX: 1130, maxX: 1750 },
      { x: 1450, y: 552, vx: 64, r: 16, minX: 1375, maxX: 1525 },
      { x: 1450, y: 454, vx: -62, r: 16, minX: 1375, maxX: 1525 },
      { x: 2290, y: 602, vx: 74, r: 16, minX: 2170, maxX: 2410 },
      // Big Dust Bunny Boss in the Dining Area!
      { x: 2350, y: FLOOR_Y - 38, vx: 64, r: 38, minX: 2000, maxX: 2740, isBoss: true },
      { x: 3170, y: 622, vx: -70, r: 16, minX: 3080, maxX: 3260 },
      { x: 3250, y: FLOOR_Y - 18, vx: -102, r: 18, minX: 3020, maxX: 3720 }
    ],
    latches: [
      { x: 750, y: 562 },
      { x: 2660, y: 512 }
    ],
    goalPos: { x: 3635, y: 325 }
  },
  {
    id: 2,
    name: 'Bedroom',
    rooms: [
      { name: 'Master Bed', start: 0, end: 960, wall: '#e6ecf2', trim: '#c7d5e2' },
      { name: 'Dresser Wall', start: 960, end: 1920, wall: '#eee6f0', trim: '#d5c6d9' },
      { name: 'Reading Nook', start: 1920, end: 2880, wall: '#e4ede9', trim: '#c2d6cc' },
      { name: 'Sunny Bay Window', start: 2880, end: 3840, wall: '#f4eedf', trim: '#ddd2b6' }
    ],
    platforms: [
      { x: 0, y: FLOOR_Y, w: WORLD_W, h: 120, type: 'floor' },
      // Master Bed area
      { x: 140, y: 710, w: 96, h: 20, type: 'bedside_table' },
      { x: 265, y: 690, w: 340, h: 30, type: 'bed' },
      { x: 635, y: 710, w: 96, h: 20, type: 'bedside_table' },
      { x: 360, y: 530, w: 180, h: 18, type: 'picture_frame' },
      { x: 680, y: 550, w: 180, h: 20, type: 'window_ledge' },
      // Dresser Wall
      { x: 1000, y: 580, w: 220, h: 24, type: 'dresser' },
      { x: 1020, y: 420, w: 180, h: 18, type: 'shelf_high' },
      { x: 1320, y: 660, w: 100, h: 20, type: 'bedside_table' },
      { x: 1480, y: 520, w: 210, h: 20, type: 'window_ledge' },
      { x: 1730, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      // Reading Nook
      { x: 1960, y: 690, w: 300, h: 30, type: 'bed' },
      { x: 2310, y: 710, w: 96, h: 20, type: 'bedside_table' },
      { x: 2060, y: 520, w: 180, h: 18, type: 'bookshelf' },
      { x: 2440, y: 560, w: 220, h: 24, type: 'dresser' },
      { x: 2480, y: 400, w: 180, h: 20, type: 'window_ledge' },
      // Sunny Bay Window
      { x: 2880, y: 620, w: 180, h: 20, type: 'window_ledge' },
      { x: 3120, y: 540, w: 220, h: 24, type: 'dresser' },
      { x: 3380, y: 470, w: 150, h: 18, type: 'shelf_high' },
      { x: 3520, y: 360, w: 230, h: 26, type: 'goal_perch' }
    ],
    decorWindows: [
      { x: 660, y: 310, w: 220, h: 240, blindTone: 'white', blindSpeed: 1.3, blindPhase: 0.4 },
      { x: 1460, y: 280, w: 250, h: 240, blindTone: 'cream', blindSpeed: 1.45, blindPhase: 2.0 },
      { x: 2460, y: 180, w: 220, h: 220, blindTone: 'white', blindSpeed: 1.55, blindPhase: 3.5 },
      { x: 2860, y: 380, w: 220, h: 240, blindTone: 'cream', blindSpeed: 1.65, blindPhase: 5.0 }
    ],
    decorPlants: [
      { x: 70, y: FLOOR_Y }, { x: 920, y: FLOOR_Y },
      { x: 2740, y: FLOOR_Y }, { x: 3420, y: FLOOR_Y }
    ],
    milletCoords: [
      [188, 670], [340, 645], [430, 645], [520, 645], [683, 670],
      [450, 490], [740, 510], [800, 510], [770, 365],
      [1060, 540], [1160, 540], [1110, 380], [1370, 620],
      [1540, 480], [1620, 480], [1585, 335], [1800, 315],
      [2040, 645], [2140, 645], [2358, 670], [2150, 480],
      [2510, 520], [2590, 520], [2570, 360], [2570, 235],
      [2970, 580], [2970, 440], [3180, 500], [3260, 500], [3455, 430]
    ],
    enemies: [
      { x: 790, y: FLOOR_Y - 18, vx: -82, r: 18, minX: 650, maxX: 980 },
      { x: 1110, y: 564, vx: 65, r: 16, minX: 1020, maxX: 1200 },
      { x: 1110, y: FLOOR_Y - 18, vx: 92, r: 18, minX: 940, maxX: 1380 },
      { x: 1580, y: FLOOR_Y - 19, vx: -102, r: 19, minX: 1380, maxX: 1900 },
      { x: 2550, y: FLOOR_Y - 18, vx: 88, r: 18, minX: 2320, maxX: 2850 },
      // Big Dust Bunny Boss in the Sunny Bay Window area!
      { x: 2970, y: FLOOR_Y - 38, vx: -68, r: 38, minX: 2800, maxX: 3350, isBoss: true },
      { x: 3230, y: 522, vx: 68, r: 16, minX: 3140, maxX: 3320 }
    ],
    latches: [
      { x: 780, y: 532 },
      { x: 1580, y: 502 },
      { x: 2570, y: 382 },
      { x: 2970, y: 602 }
    ],
    goalPos: { x: 3635, y: 295 }
  },
  {
    id: 3,
    name: 'Kitchen',
    rooms: [
      { name: 'Pantry Corner', start: 0, end: 960, wall: '#fcef9b', trim: '#f2dd72' },
      { name: 'Prep Counter', start: 960, end: 1920, wall: '#fef2a8', trim: '#f3e07d' },
      { name: 'Cooking Range', start: 1920, end: 2880, wall: '#fdeca0', trim: '#efda73' },
      { name: 'Breakfast Bar', start: 2880, end: 3840, wall: '#fff3b0', trim: '#f4e182' }
    ],
    platforms: [
      { x: 0, y: FLOOR_Y, w: WORLD_W, h: 120, type: 'floor' },
      // Pantry Corner
      { x: 130, y: 735, w: 68, h: 16, type: 'chair_seat' },
      { x: 220, y: 490, w: 150, h: 26, type: 'refrigerator' },
      { x: 400, y: 675, w: 230, h: 22, type: 'white_cabinet' },
      { x: 420, y: 575, w: 190, h: 20, type: 'white_upper_cabinet' },
      { x: 650, y: 675, w: 260, h: 22, type: 'white_cabinet' },
      { x: 680, y: 555, w: 220, h: 20, type: 'window_ledge' },
      // Prep Counter
      { x: 980, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 1055, y: 740, w: 68, h: 16, type: 'chair_seat' },
      { x: 1120, y: 675, w: 220, h: 22, type: 'white_cabinet' },
      { x: 1340, y: 675, w: 170, h: 22, type: 'kitchen_sink' },
      { x: 1510, y: 675, w: 220, h: 22, type: 'white_cabinet' },
      { x: 1120, y: 490, w: 160, h: 20, type: 'white_upper_cabinet' },
      { x: 1130, y: 585, w: 160, h: 16, type: 'shelf_high' },
      { x: 1300, y: 520, w: 250, h: 20, type: 'window_ledge' },
      { x: 1345, y: 390, w: 160, h: 18, type: 'shelf_high' },
      { x: 1570, y: 490, w: 160, h: 20, type: 'white_upper_cabinet' },
      { x: 1560, y: 585, w: 160, h: 16, type: 'shelf_high' },
      { x: 1770, y: 725, w: 80, h: 16, type: 'chair_seat' },
      // Cooking Range
      { x: 1905, y: 740, w: 68, h: 16, type: 'chair_seat' },
      { x: 1960, y: 675, w: 190, h: 22, type: 'white_cabinet' },
      { x: 2150, y: 673, w: 170, h: 24, type: 'stove' },
      { x: 2320, y: 675, w: 190, h: 22, type: 'white_cabinet' },
      { x: 1960, y: 490, w: 170, h: 20, type: 'white_upper_cabinet' },
      { x: 2165, y: 455, w: 140, h: 18, type: 'shelf_high' },
      { x: 2340, y: 490, w: 170, h: 20, type: 'white_upper_cabinet' },
      { x: 2580, y: 675, w: 210, h: 22, type: 'white_cabinet' },
      { x: 2580, y: 530, w: 210, h: 20, type: 'window_ledge' },
      // Breakfast Bar
      { x: 2860, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 3000, y: 740, w: 68, h: 16, type: 'chair_seat' },
      { x: 3060, y: 675, w: 240, h: 22, type: 'white_cabinet' },
      { x: 3140, y: 580, w: 160, h: 18, type: 'shelf_high' },
      { x: 3110, y: 480, w: 180, h: 20, type: 'white_upper_cabinet' },
      { x: 3470, y: 675, w: 260, h: 22, type: 'white_cabinet' },
      { x: 3470, y: 590, w: 260, h: 20, type: 'window_ledge' },
      { x: 3520, y: 365, w: 230, h: 26, type: 'goal_perch' }
    ],
    decorWindows: [
      { x: 680, y: 325, w: 220, h: 230, blindTone: 'white', blindSpeed: 1.5, blindPhase: 0.7 },
      { x: 1300, y: 300, w: 250, h: 220, blindTone: 'cream', blindSpeed: 1.6, blindPhase: 2.3 },
      { x: 2580, y: 300, w: 210, h: 230, blindTone: 'white', blindSpeed: 1.75, blindPhase: 3.9 },
      { x: 3470, y: 350, w: 260, h: 240, blindTone: 'cream', blindSpeed: 1.85, blindPhase: 5.2 }
    ],
    decorPlants: [
      { x: 70, y: FLOOR_Y }, { x: 930, y: FLOOR_Y },
      { x: 2820, y: FLOOR_Y }, { x: 3390, y: FLOOR_Y }
    ],
    milletCoords: [
      [265, 450], [325, 450], [470, 635], [555, 635], [515, 535],
      [740, 635], [820, 635], [790, 515], [790, 380],
      [1050, 315], [1220, 635], [1390, 635], [1460, 635], [1610, 635],
      [1215, 450], [1430, 480], [1430, 350], [1655, 450],
      [2040, 635], [2235, 628], [2410, 635],
      [2045, 450], [2235, 415], [2425, 450],
      [2685, 490], [2685, 355], [2640, 635], [2730, 635],
      [2930, 315], [3140, 635], [3230, 635], [3200, 440],
      [3560, 550], [3640, 550], [3600, 445]
    ],
    enemies: [
      { x: 520, y: 659, vx: 66, r: 16, minX: 420, maxX: 610 },
      { x: 510, y: FLOOR_Y - 18, vx: 90, r: 18, minX: 390, maxX: 900 },
      { x: 1425, y: 659, vx: 72, r: 16, minX: 1170, maxX: 1680 },
      { x: 1440, y: FLOOR_Y - 18, vx: -98, r: 18, minX: 1160, maxX: 1750 },
      { x: 2235, y: 657, vx: 76, r: 16, minX: 1980, maxX: 2490 },
      // Big Dust Bunny Boss patrolling the Cooking Range floor!
      { x: 2300, y: FLOOR_Y - 38, vx: -68, r: 38, minX: 1940, maxX: 2740, isBoss: true },
      { x: 3180, y: FLOOR_Y - 18, vx: 96, r: 18, minX: 2980, maxX: 3440 }
    ],
    latches: [
      { x: 780, y: 537 },
      { x: 1411, y: 502 },
      { x: 2685, y: 512 },
      { x: 3580, y: 572 }
    ],
    goalPos: { x: 3635, y: 300 }
  },
  {
    id: 4,
    name: 'Christmas',
    secret: true,
    rooms: [
      { name: 'Fireside Hearth', start: 0, end: 960, wall: '#f5e4dc', trim: '#d8b5a6' },
      { name: 'Tree Parlor', start: 960, end: 1920, wall: '#e3efe6', trim: '#bfd6c6' },
      { name: 'Gift Alcove', start: 1920, end: 2880, wall: '#e5eef6', trim: '#c2d5e6' },
      { name: 'Winter Conservatory', start: 2880, end: 3840, wall: '#edf2f7', trim: '#cbd8e6' }
    ],
    platforms: [
      { x: 0, y: FLOOR_Y, w: WORLD_W, h: 120, type: 'floor' },
      // Fireside Hearth
      { x: 160, y: 735, w: 90, h: 20, type: 'gift_stack', color: '#dc2626', ribbon: '#fbbf24' },
      { x: 290, y: 650, w: 230, h: 24, type: 'fireplace' },
      { x: 560, y: 730, w: 95, h: 20, type: 'gift_stack', color: '#15803d', ribbon: '#f87171' },
      { x: 690, y: 580, w: 180, h: 20, type: 'window_ledge' },
      { x: 350, y: 510, w: 170, h: 18, type: 'picture_frame' },
      { x: 130, y: 450, w: 170, h: 18, type: 'shelf_high' },
      // Tree Parlor
      { x: 970, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 1155, y: 735, w: 95, h: 20, type: 'gift_stack', color: '#2563eb', ribbon: '#fde047' },
      { x: 1300, y: 660, w: 300, h: 22, type: 'tree_tier', tier: 0, treeCenter: 1450 },
      { x: 1340, y: 565, w: 220, h: 20, type: 'tree_tier', tier: 1, treeCenter: 1450 },
      { x: 1380, y: 470, w: 140, h: 18, type: 'tree_tier', tier: 2, treeCenter: 1450 },
      { x: 1410, y: 380, w: 80, h: 16, type: 'tree_tier', tier: 3, treeCenter: 1450 },
      { x: 1625, y: 730, w: 95, h: 20, type: 'gift_stack', color: '#dc2626', ribbon: '#ffffff' },
      { x: 1680, y: 560, w: 190, h: 20, type: 'window_ledge' },
      // Gift Alcove
      { x: 1940, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 2110, y: 725, w: 85, h: 20, type: 'gift_stack', color: '#15803d', ribbon: '#fbbf24' },
      { x: 2220, y: 635, w: 280, h: 22, type: 'hot_cocoa_table' },
      { x: 2530, y: 725, w: 85, h: 20, type: 'gift_stack', color: '#9333ea', ribbon: '#fde047' },
      { x: 2260, y: 490, w: 200, h: 18, type: 'bookshelf' },
      { x: 2630, y: 540, w: 200, h: 20, type: 'window_ledge' },
      { x: 2420, y: 370, w: 170, h: 18, type: 'shelf_high' },
      // Winter Conservatory
      { x: 2890, y: 360, w: 140, h: 24, type: 'door_frame', height: 460 },
      { x: 3070, y: 685, w: 230, h: 26, type: 'festive_sofa', seatH: 109 },
      { x: 3340, y: 590, w: 140, h: 18, type: 'shelf_high' },
      { x: 3150, y: 475, w: 170, h: 18, type: 'shelf_high' },
      { x: 3480, y: 610, w: 240, h: 22, type: 'window_ledge' },
      { x: 3520, y: 360, w: 230, h: 26, type: 'goal_perch' }
    ],
    decorWindows: [
      { x: 680, y: 340, w: 200, h: 240, blindTone: 'cream', blindSpeed: 1.6, blindPhase: 0.5 },
      { x: 1680, y: 320, w: 190, h: 240, blindTone: 'white', blindSpeed: 1.75, blindPhase: 2.1 },
      { x: 2630, y: 300, w: 200, h: 240, blindTone: 'cream', blindSpeed: 1.85, blindPhase: 3.7 },
      { x: 3470, y: 360, w: 260, h: 250, blindTone: 'white', blindSpeed: 1.95, blindPhase: 5.1 }
    ],
    decorPlants: [
      { x: 75, y: FLOOR_Y }, { x: 915, y: FLOOR_Y },
      { x: 1900, y: FLOOR_Y }, { x: 2850, y: FLOOR_Y },
      { x: 3395, y: FLOOR_Y }
    ],
    milletCoords: [
      [205, 695], [350, 610], [405, 610], [460, 610], [608, 690],
      [780, 540], [780, 395], [435, 470], [215, 410],
      [1040, 315], [1202, 695], [1370, 620], [1530, 620],
      [1405, 525], [1495, 525], [1450, 430], [1450, 338],
      [1672, 690], [1775, 520], [1775, 375],
      [2010, 315], [2152, 685], [2290, 595], [2360, 595], [2430, 595],
      [2572, 685], [2360, 450], [2730, 500], [2730, 355], [2505, 330],
      [2960, 315], [3140, 645], [3230, 645], [3410, 550],
      [3235, 435], [3560, 570], [3640, 570], [3600, 455]
    ],
    enemies: [
      { x: 405, y: 634, vx: 66, r: 16, minX: 310, maxX: 500 },
      { x: 520, y: FLOOR_Y - 18, vx: 92, r: 18, minX: 300, maxX: 880 },
      { x: 1450, y: 644, vx: 72, r: 16, minX: 1320, maxX: 1580 },
      { x: 1500, y: FLOOR_Y - 18, vx: -98, r: 18, minX: 1130, maxX: 1880 },
      { x: 2360, y: 619, vx: 78, r: 16, minX: 2240, maxX: 2480 },
      // Big Festive Santa-Hat Dust Bunny Boss!
      { x: 2400, y: FLOOR_Y - 38, vx: -72, r: 38, minX: 2100, maxX: 2820, isBoss: true },
      { x: 3250, y: FLOOR_Y - 18, vx: 102, r: 18, minX: 3040, maxX: 3720 }
    ],
    latches: [
      { x: 765, y: 562 },
      { x: 1760, y: 542 },
      { x: 2715, y: 522 },
      { x: 3580, y: 592 }
    ],
    goalPos: { x: 3635, y: 295 }
  }
];
