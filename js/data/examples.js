const EXAMPLES = [
  {
    id: 'example-3d-scene',
    name: '3D场景渲染',
    description: '30 秒运行实录，展示太空、麦田、港口与海洋场景，包含 GLB 模型显示、自定义材质效果及二维界面叠加。',
    thumbnail: '../../images/examples/example-3d-scene.jpg',
    video: '../../images/examples/example-3d-scene.mp4',
    tags: ['3D', 'GLB 模型', '场景渲染']
  },
  {
    id: 'example-skeletal-animation',
    name: '骨骼动画展示',
    description: 'Lumi 角色运行实录，展示蒙皮骨骼、关节层级，以及 Idle、Walk、Run、Jump 四个动画的播放切换。',
    thumbnail: '../../images/examples/example-skeletal-animation.jpg',
    video: '../../images/examples/example-skeletal-animation.mp4',
    tags: ['3D', '蒙皮骨骼', 'Animation']
  },
  {
    id: 'example-towers-rising',
    name: '孤境守卫',
    description: '水墨风格的二维生存守卫游戏，33 秒实录展示主界面、武器切换、角色选择、本局赐福与波次战斗。',
    thumbnail: '../../images/examples/example-towers-rising.jpg',
    video: '../../images/examples/example-towers-rising.mp4',
    tags: ['2D', '水墨风格', '生存守卫'],
    download: 'https://github.com/carlosyzy/Boo-Engine-Towers-Rising'
  },
  {
    id: 'example-bricked',
    name: '消星星游戏',
    description: '一个简单的消星星游戏，玩家需要点击星星来消除它们。',
    thumbnail: '../../images/examples/example-bricked.jpg',
    video: '../../images/examples/example-bricked.mp4',
    tags: ['基础', '2D', '音效'],
    download: 'https://github.com/carlosyzy/Boo-Engine-Bricked'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EXAMPLES;
}
