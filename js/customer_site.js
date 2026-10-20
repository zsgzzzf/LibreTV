const CUSTOMER_SITES = {
    modu: {
        api: 'https://moduzy.com/api.php/provide/vod',
        name: '魔都资源',
    },
    ikun: {
        api: 'https://ikunzyapi.com/api.php/provide/vod/',
        name: 'ikun|点播',
    },
    maotai: {
        api: 'http://hongniuzy2.com/api.php/provide/vod',
        name: '紅牛資源',
    },
    yutu: {
        api: 'https://apiyutu.com/api.php/provide/vod',
        name: '玉兔',
        adult: true,
    },
    xiaojizy: {
        api: 'https://api.xiaojizy.live/provide/vod?ac=list',
        name: '小鸡资源',
        adult: true,
    },
    rycj: {
        api: 'https://cj.rycjapi.com/api.php/provide/vod',
        name: '如意资源',
    },
    fqzy: {
        api: 'https://fqzy.me/api.php/provide/vod',
        name: '番茄资源',
        adult: true,
    },
    doubanzy: {
        api: 'http://jyzyapi.com/provide/vod',
        name: '金鹰资源',
    },
    iqiyizy: {
        api: 'https://iqiyizyapi.com/api.php/provide/vod',
        name: '爱奇艺资源',
    },
    dyttzy: {
        api: 'http://caiji.dyttzyapi.com/api.php/provide/vod',
        name: '电影天堂【不可直接看】',
    },
    wolongzy: {
        api: 'http://api.ukuapi.com/api.php/provide/vod',
        name: 'U酷资源',
    },
};

// 调用全局方法合并
if (window.extendAPISites) {
    window.extendAPISites(CUSTOMER_SITES);
} else {
    console.error("错误：请先加载 config.js！");
}
