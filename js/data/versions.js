const VERSIONS = [
  {
    version: '1.0.1',
    date: '2026-12-10',
    type: 'minor',
    isLatest: true,
    summary: '新增3D场景渲染、GLB 模型显示、蒙皮骨骼动画与 Animation 系统，同时完善二维组件、资源、音频及跨平台运行能力。',
    sections: [
      {
        title: '3D场景与模型',
        items: [
          '新增 Node3D 3D节点，支持局部与世界位置、旋转、缩放，配合透视相机组织3D场景',
          '新增 MeshRenderer 网格渲染组件，支持按子网格配置材质与纹理',
          '新增 GLBAsset 与 GLBModel，支持导入 GLB 模型层级、网格、纹理及模型显示，并提供同步与异步加载入口',
          '新增3D内置 Unlit Shader 与材质，支持项目自定义3D材质和着色器',
          '支持3D场景与二维界面叠加，提供太空、麦田、港口、海洋场景示例'
        ]
      },
      {
        title: '动画系统与蒙皮骨骼',
        items: [
          '新增 Animation 与 AnimationManager，统一组织和播放节点变换动画及 GLB 骨骼动画',
          '新增 AnimationAsset、SkeletonAsset 和 SkinnedMeshRenderer，支持骨架关节绑定、逆绑定矩阵及蒙皮网格渲染',
          'Animation 支持片段切换、播放、暂停、继续、停止、恢复姿态、调速与时间定位',
          '支持 Once、Loop、PingPong、ClampForever 播放模式，以及 LINEAR、STEP、CUBICSPLINE 变换插值',
          '新增 Lumi 角色示例，展示 Idle、Walk、Run、Jump 四个动画与骨骼调试显示'
        ]
      },
      {
        title: '新增功能',
        items: [
          '新增2D粒子组件UIParticle，可配置发射、生命周期、运动与显示参数',
          '新增拖尾组件UITrail，支持宽度、颜色、生命周期与采样密度配置，配套内置拖尾材质与Shader',
          '新增图集资源AtlasAsset，UISprite可通过setAtlasFrame使用图集中的帧',
          '新增UIButton、UISlider、UIListView、UIListViewItem和输入事件拦截组件',
          '新增LocalUtil本地缓存工具，支持字符串、整数、浮点数和布尔值的读写与清理'
        ]
      },
      {
        title: '渲染与资源',
        items: [
          '优化渲染状态刷新与迭代查找逻辑，修复渲染状态关联问题',
          '精灵支持无显式材质的提交路径',
          '完善多资源加载、进度回调、回调移除与任务清理'
        ]
      },
      {
        title: '音频',
        items: [
          '重构背景音乐与音效的管理流程，接入FFmpeg解码',
          '修复音效延迟、播放不循环以及Windows环境下的播放异常'
        ]
      },
      {
        title: '平台与引擎线程',
        items: [
          '引擎主循环迁移到独立子线程，平台侧通过Game::post向引擎线程投递任务',
          '完善鸿蒙原生工程，处理手机横竖屏旋转',
          '完善macOS子线程渲染流程与Android子线程运行方式',
          '完善Windows构建脚本，接入桌面窗口标题与图标配置',
          '适配Windows和macOS平台低DPR场景下的显示与坐标'
        ]
      }
    ],
    article: 'https://gitee.com/carlosyzy/Boo-Engine-File/blob/main/v1.0.1/README.md',
    download: 'https://github.com/carlosyzy/Boo-Engine/releases',
    github: 'https://github.com/carlosyzy/Boo-Engine'
  },
  {
    version: '1.0.0',
    date: '2026-05-30',
    type: 'minor',
    isLatest: false,
    features: [
      '1.引擎第一个版本v1.0.0发布',
      '2.新增2D组件UISprite,UIBMFont,UIMask基础渲染组件',
      '3.新增AssetManager资源管理系统',
      '4.新增AudioManager音频管理系统',
      '5.支持多平台开发(Windows, macOS, Android)'
    ],
    download: 'https://github.com/carlosyzy/Boo-Engine/releases',
    github: 'https://github.com/carlosyzy/Boo-Engine'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = VERSIONS;
}
