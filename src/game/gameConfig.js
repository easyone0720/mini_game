import Phaser from 'phaser';
import { Preloader } from './scenes/Preloader';
import { MainMenu } from './scenes/MainMenu';
import { Game } from './scenes/Game';

export const gameConfig = {
    type: Phaser.AUTO,
    width: 400, // Narrower width for a vertical scrolling game
    height: 600,
    parent: 'game-container',
    backgroundColor: '#87CEEB', // Sky blue background
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 800 }, // Slightly higher gravity for doodle jump feel
            debug: false
        }
    },
    scene: [
        Preloader,
        MainMenu,
        Game
    ]
};
