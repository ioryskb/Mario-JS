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
    element: document.getElementById('mario')
}