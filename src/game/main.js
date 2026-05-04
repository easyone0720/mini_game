import Phaser from 'phaser';
import { gameConfig } from './gameConfig';

const StartGame = (parent) => {
    return new Phaser.Game({ ...gameConfig, parent });
};

export default StartGame;