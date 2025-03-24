// history.ts
Component({
  data: {
    journalHistory: [] as Array<{date: string, content: string, duration: number}> // 历史记录
  },
  
  lifetimes: {
    attached() {
      // 加载历史记录
      this.loadJournalHistory();
    }
  },
  
  methods: {
    // 加载历史记录
    loadJournalHistory() {
      const history = wx.getStorageSync('meditation_journal_history');
      if (history) {
        this.setData({
          journalHistory: JSON.parse(history)
        });
      }
    },
    
    // 格式化时长显示
    formatDuration(seconds: number) {
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) {
        return `${minutes}分钟`;
      } else {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}小时${remainingMinutes > 0 ? remainingMinutes + '分钟' : ''}`;
      }
    }
  }
});