import { Scene } from 'phaser';

export class Preloader extends Scene {
    constructor() {
        super('Preloader');
    }

    preload() {
        // 병아리 이미지 로드
        this.load.image('player', '/chick.png'); // public 폴더에 바로 넣었으니 이 경로

        // 플랫폼 (흰색 사각형)
        const graphics = this.make.graphics();
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(0, 0, 80, 15);
        graphics.generateTexture('platform', 80, 15);
        graphics.clear();
    }

    create() {
        this.scene.start('MainMenu');
    }
}