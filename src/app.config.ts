export default defineAppConfig({
  pages: [
    'pages/speech/index',
    'pages/communication/index',
    'pages/reward/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FF9EAA',
    navigationBarTitleText: '牙牙小助手',
    navigationBarTextStyle: 'white',
    backgroundColor: '#FFF5F7'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#FF7B89',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/speech/index',
        text: '童趣话术'
      },
      {
        pagePath: 'pages/communication/index',
        text: '家长沟通'
      },
      {
        pagePath: 'pages/reward/index',
        text: '奖励中心'
      }
    ]
  }
})
