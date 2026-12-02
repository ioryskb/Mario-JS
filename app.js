// Game constants
const GRAVITY = 0.5
const JUMP_FORCE = -12
const MOVE_SPEED = 2.5
const ENEMY_SPEED = 1

// Game state
let gameState = {
    score: 0,
    level: 1,
    lives: 3,
    gameRunning: true,
    keys: {}
}

//Player object
let player = {
    element: document.getElementById('mario'),
    x: 50,
    y: 300,
    widht: 20,
    height: 20,
    velocityX: 0,
    velocityY: 0,
    grounded: false,
    big: false,
    bigTimer: 0
}

// Game objects arrays
let gameObjects = {
    platforms: [],
    enemies: [],
    coins: [],
    surpriseBlocks: [],
    pipes: []
}

// Levels
const levels = [
    // level 1
    {
        platforms: [

            { x: 0, y: 360, widht:400, height: 40, type: 'ground' },
            { x: 500, y: 360, widht:300, height: 40, type: 'ground' },
            { x: 200, y: 280, widht:60, height: 20, type: 'floating' },
            { x: 300, y: 240, widht:60, height: 20, type: 'floating' },
            { x: 600, y: 280, widht:80, height: 20, type: 'floating' }

        ],

        enemies: [
            { x:250, y: 344, type: 'brown' },
            { x:550, y: 344, type: 'brown' }
        ],

        coins: [

            {x: 220, y:260 },
            {x: 320, y:220 },
            {x: 620, y:260 }

        ],
        surpriseBlocks: [

            { x: 350, y: 220, type: 'mushroom' }

        ],
        pipes: [

            { x: 750, y: 220 }

        ]

    },

    // level 2
    {
        platforms: [

            { x: 0, y: 360, width: 200, height: 40, type: 'blue' },
            { x: 300, y: 360, width: 200, height: 40, type: 'blue' },
            { x: 600, y: 360, width: 200, height: 40, type: 'blue' },
            { x: 150, y: 300, width: 40, height: 20, type: 'blue' },
            { x: 250, y: 280, width: 40, height: 20, type: 'blue' },
            { x: 350, y: 260, width: 40, height: 20, type: 'blue' },
            { x: 450, y: 240, width: 40, height: 20, type: 'blue' },
            { x: 550, y: 280, width: 60, height: 20, type: 'blue' },

        ],
        enemies: [

            { x: 350, y: 344, type: 'purple' },
            { x: 650, y: 344, type: 'purple' },
            { x: 570, y: 264, type: 'purple' }

        ],
        coins: [

            {x: 170, y:280 },
            {x: 270, y:260 },
            {x: 370, y:240 },
            {x: 470, y:220 },
            {x: 570, y:260 }

        ],
        surpriseBlocks: [

            { x: 200, y: 260, type: 'coin' },
            { x: 400, y: 220, type: 'mushroom' }

        ],
        pipes: [

            { x: 750, y: 300 }

        ]
    }
]