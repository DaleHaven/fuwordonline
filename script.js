// 福字图片列表
const fuImages = [
    'image/10001.jpg',
    'image/10002.jpg',
    'image/10003.jpeg',
    'image/10004.jpeg',
    'image/10005.jpeg',
    'image/10006.jpg',
    'image/10007.jpg',
    'image/10008.jpg',
    'image/10009.jpg',
    'image/10010.jpg',
    'image/10011.jpg',
    'image/10012.jpg',
    'image/10013.jpg',
    'image/10014.jpg',
    'image/10015.jpg',
    'image/10016.jpg',
    'image/10017.jpg',
    'image/10018.jpg'
];

// 获取DOM元素
const fuImage = document.getElementById('fuImage');
const changeButton = document.getElementById('changeButton');

// 当前显示的图片索引
let currentImageIndex = 0;

// 随机切换图片函数
function changeFuImage() {
    // 获取不与当前图片重复的随机图片索引
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * fuImages.length);
    } while (randomIndex === currentImageIndex && fuImages.length > 1);
    
    currentImageIndex = randomIndex;
    
    // 添加淡出效果
    fuImage.classList.add('fade-out');
    
    // 等待淡出效果完成后更换图片并添加淡入效果
    setTimeout(() => {
        fuImage.src = fuImages[randomIndex];
        fuImage.classList.remove('fade-out');
        fuImage.classList.add('fade-in');
        
        // 淡入效果结束后移除类名，为下次切换做准备
        setTimeout(() => {
            fuImage.classList.remove('fade-in');
        }, 500);
    }, 500);
}

// 为按钮添加点击事件
changeButton.addEventListener('click', changeFuImage);

// 图片加载完成后处理
fuImage.addEventListener('load', function() {
    // 确保图片完全加载后显示
    fuImage.classList.remove('fade-out');
});

// 初始化：随机选择一张图片
window.onload = function() {
    changeFuImage();
};