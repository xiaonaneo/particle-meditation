Page({
  data: {
    // 您现有的数据
    isMeditating: false,
    startTime: 0,
    displayTime: '00:00',
    journalContent: '',
    currentWisdom: '',
    particles: [],
    // 修正音效文件路径 - 去掉开头的/miniprogram
    startSoundSrc: 'assets/sounds/meditation_start.mp3',
    endSoundSrc: 'assets/sounds/meditation_end.mp3'
  },

  onLoad: function() {
    // 您现有的代码
    
    // 使用新的音频API初始化
    this.startSound = wx.createInnerAudioContext();
    this.startSound.src = this.data.startSoundSrc;
    
    this.endSound = wx.createInnerAudioContext();
    this.endSound.src = this.data.endSoundSrc;
  },

  toggleMeditation: function() {
    if (!this.data.isMeditating) {
      // 开始冥想
      this.setData({
        isMeditating: true,
        startTime: Date.now()
      });
      
      // 播放开始冥想的音效
      this.startSound.stop(); // 先停止可能正在播放的音频
      this.startSound.play();
      
      // 其他开始冥想的逻辑
    } else {
      // 结束冥想
      this.setData({
        isMeditating: false
      });
      
      // 播放结束冥想的音效
      this.endSound.stop(); // 先停止可能正在播放的音频
      this.endSound.play();
      
      // 其他结束冥想的逻辑
    }
  },

  // 您的其他方法
  updateJournalContent: function(e) {
    this.setData({
      journalContent: e.detail.value
    });
  },

  saveJournal: function() {
    // 保存冥想记录的逻辑
  },

  touchStart: function(e) {
    // 触摸开始逻辑
  },

  touchMove: function(e) {
    // 触摸移动逻辑
  },

  touchEnd: function(e) {
    // 触摸结束逻辑
  },
  
  // 添加页面卸载时的清理
  onUnload: function() {
    // 释放音频资源
    if (this.startSound) {
      this.startSound.destroy();
    }
    if (this.endSound) {
      this.endSound.destroy();
    }
  }
})