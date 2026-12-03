/* pixel_engine 已移至后端 PHP（api/lib/MinecraftColors.php）*/
/* 空壳文件，仅保留 minecraftColors 全局变量声明 */
var minecraftColors = [
    { name: '白色', hex: '#FFFFFF', rgb: [255,255,255], block: 'white_concrete', note: '白色混凝土' },
    { name: '橙色', hex: '#D87F33', rgb: [216,127,51], block: 'orange_concrete', note: '橙色混凝土' },
    { name: '品红色', hex: '#B24CD8', rgb: [178,76,216], block: 'magenta_concrete', note: '品红色混凝土' },
    { name: '淡蓝色', hex: '#41B2C4', rgb: [65,178,196], block: 'light_blue_concrete', note: '淡蓝色混凝土' },
    { name: '黄色', hex: '#EAC053', rgb: [234,192,83], block: 'yellow_concrete', note: '黄色混凝土' },
    { name: '黄绿色', hex: '#5E9C35', rgb: [94,156,53], block: 'lime_concrete', note: '黄绿色混凝土' },
    { name: '粉红色', hex: '#D86E8F', rgb: [216,110,143], block: 'pink_concrete', note: '粉红色混凝土' },
    { name: '灰色', hex: '#414141', rgb: [65,65,65], block: 'gray_concrete', note: '灰色混凝土' },
    { name: '淡灰色', hex: '#9C9C9C', rgb: [156,156,156], block: 'light_gray_concrete', note: '淡灰色混凝土' },
    { name: '青色', hex: '#35808A', rgb: [53,128,138], block: 'cyan_concrete', note: '青色混凝土' },
    { name: '紫色', hex: '#7243B5', rgb: [114,67,181], block: 'purple_concrete', note: '紫色混凝土' },
    { name: '蓝色', hex: '#2A319A', rgb: [42,49,154], block: 'blue_concrete', note: '蓝色混凝土' },
    { name: '棕色', hex: '#73452B', rgb: [115,69,43], block: 'brown_concrete', note: '棕色混凝土' },
    { name: '绿色', hex: '#4C6126', rgb: [76,97,38], block: 'green_concrete', note: '绿色混凝土' },
    { name: '红色', hex: '#9C2A2A', rgb: [156,42,42], block: 'red_concrete', note: '红色混凝土' },
    { name: '黑色', hex: '#161616', rgb: [22,22,22], block: 'black_concrete', note: '黑色混凝土' }
];
// 保持 pixel_engine API 兼容
var PixelEngine = {
    dither: function() { throw new Error('像素画引擎已移至后端'); },
    matchColor: function() { throw new Error('已移至后端'); }
};
