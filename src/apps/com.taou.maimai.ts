import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.taou.maimai',
  name: '脉脉',
  groups: [
    {
      key: 1,
      name: '全屏广告-弹窗广告',
      desc: '点击关闭',
      fastQuery: true,
      enable: true,
      forcedTime: 3000,
      activityIds: '.MainActivity',
      rules: [
        {
          matches:
            '[vid="adRootCl"] > ImageView[vid="adshow_close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
