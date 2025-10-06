import { formatTime } from '../../utils/util'

// meditation.ts
Component({
  data: {
    // 智慧箴言数组
    wisdomList: [
      "物质，只是一种观察世界的方式。",
      "凡所有相，皆是虚妄。若见诸相非相，即见如来。",
      "一切有为法，如梦幻泡影。如露亦如电，应作如是观。",
      "江畔何人初见月？江月何年初照人？",
      "盖将自其变者而观之，则天地曾不能以一瞬；自其不变者而观之，则物与我皆无尽也。",
      "念念不忘，必有回响。",
      "所有的相遇都是久别重逢。",
      "一个杯子必须空了才有用。",
      "一切只是刚刚好。",
      "只有由感官经验塑造出来的世界，没有绝对的真实世界。",
      "有效果比有道理更重要。",
      "每个人都已经具备使自己成功快乐的全部资源。",
      "重复旧的行为，只会得到旧的结果。",
      "在任何一个系统里，最灵活的部分便是最能影响大局的部分。",
      "没有挫败，只有反馈信息。",
      "观者即是被观之物。",
      "世界是我们内心的投射。",
      "真正的学习是从已知进入未知。",
      "关系最有趣的部分，就在于它的不安全和无法掌控。",
      "重点并不是不依赖，而是看到不依赖只是一种对抗依赖的反应。",
      "害怕自己什么都不是，会助长心中的幻觉。",
      "当自我消失时，爱才会出现。",
      "思想是一种局限，一种从记忆中生出的反应。",
      "自我认识就是在每个当下，发现自己的动机、欲求、思想和偏好。",
      "你的使命早已存在于你内心，刻意去寻找只会阻碍它的成长。",
      "当你批判别人的情绪时，其实就是在拒绝你自己内心的情绪。",
      "大多数人认为自信源于表现完美，但真正的自信，来自于明白你的价值不取决于你的表现。",
      "很多人以为平静就是永远不再烦躁。真正的平静，是能坦然面对自己的烦躁，而不是去排斥它。",
      "如果你不敢展现真实的自己，就永远无法被真实地接纳。",
      "下次你感到焦虑时，留意一下，这其中有多少是被你压抑的兴奋感。",
      "人们想要的不是你完美无缺，而是真实地和你建立连接。",
      "下一次你感到麻木、抑郁时，仔细观察一下，这其中有多少是被你压抑的愤怒。",
      "很多时候，我们为了避免被别人抛弃，反而先抛弃了真正的自己。",
      "如果无法接纳某种情绪，那就试着接纳你对它的抵触。",
      "总是试图分析情绪，会阻碍你真正感受到情绪带来的智慧。",
      "痛苦是一把钥匙。",
      "允许一切发生。",
      "月明星稀，乌鹊南飞。",
      "庄生晓梦迷蝴蝶，望帝春心托杜鹃。",
      "它们穿行于这个世界，却不属于任何一个角落。",
      "借我后天长成的先天，借我变如不曾改变。",
      "想一想，问自己，莫打听。",
      "生活不是你得到的东西，而是你经历的东西。",
      "只有穿过浓密的黑夜，才能抵达无限的光明。",
      "你每放松和释放一次，一小片痛苦就会永远离开。",
      "任何逃避痛苦的行为，都会成为通向痛苦本身的大门。",
      "如果你是正在观看某个事物的主体，那么这个事物就不是你。",
      "你的意识所感受到的，是你用现实构建的心理模型，而不是现实本身。",
      "这件事情，究竟是你的愿望，还是你必须要做的事情？",
      "我这么想，会让自己更好呢，还是更糟糕呢？",
      "大部分人只会注意到这件事重要不重要，而不会去想在这件事里，我能控制的是什么？",
      "独立思考的基础是感受。",
      "思维是如何进化的？就是承认我们了解的只是局部的知识，并探索其他的可能性。",
      "我们通常会用自己的应对方式去建构生活，而不是根据生活选择一种合适的应对方式。",
      "自我接纳舍弃的是什么？就是那种对生活的过度控制，对完美自我的幻想和执念。",
      "带着问题生存，为所当为。",
      "自我发展成熟的标志，就是越来越能分清楚别人的事和我的事，别人的情感和我的情感。",
      "每一次刺激和反应，都是一次重塑神经网络的机会。",
      "在刺激和回应之间还留有一些空间，这个空间允许我们以自己的意志，去选择回应方式，这些回应包含了我们的成长和自由。",
      "我们的精力应该放在，在不完美的世界里，如何使自己仍然拥有成功快乐的人生。",
      "很多人的困扰，来自要改变其他的人事物。其实他们真正的需要，是改变自己对世界人事物的看法。",
      "如果十年后的我现在就在我身边，他会建议我怎么选择？",
      "如果我忘掉过去的一切，现在的我会怎么选择？",
      "犯错是一种失败，还是一个珍贵的学习机会？",
      "天地玄黄，宇宙洪荒。日月盈昃，辰宿列张。",
      "如果明天就是下一生，你要如何度过今天？",
      "长大这件事，就是学着不再轻信别人对自己的评价。",
      "检验一流智力的标准，在于能否在头脑中同时存在两种相反的想法，还维持正常行事的能力。",
      "不去对抗旧习惯，直接建立新习惯。",
      "不是风动，不是幡动，仁者心动。",
      "菩提本无树，明镜亦非台。本来无一物，何处惹尘埃？",
      "没有不好的天气，只有不好的心情。",
      "我们无法在提出问题的维度上去解决问题。",
      "觉醒意味着与无法避免的任何事情无条件的合作。",
      "允许我的经验如其所是，而不去作出改变它的努力，就会有一种存在的自然状态开始从底层涌到意识中来。",
      "回家就是水回到了水里。",
      "我真的知道我自以为知道的事，还是我只是吸取了他人的信念与意见？",
      "让我们陷入麻烦的不是无知，而是自以为正确的谬误。"
    ],
    currentWisdom: "", // 当前显示的箴言
    
    // 冥想计时相关
    timeOptions: [
      { label: "1分30秒", value: 90 },
      { label: "5分钟", value: 300 },
      { label: "10分钟", value: 600 },
      { label: "15分钟", value: 900 },
      { label: "20分钟", value: 1200 },
      { label: "30分钟", value: 1800 },
      { label: "45分钟", value: 2700 },
      { label: "60分钟", value: 3600 },
      { label: "90分钟", value: 5400 },
      { label: "120分钟", value: 7200 }
    ],
    selectedTimeIndex: 0, // 默认选择5分钟
    remainingTime: 300, // 剩余时间（秒）
    displayTime: "05 00", // 显示时间
    isMeditating: false, // 是否正在冥想
    timer: null as any, // 计时器
    audioContext: null as any, // 音频上下文
    dingAudio: null as any, // 发送音效上下文
    
    // 音频缓存
    audioCache: {} as Record<string, any>,
    
    // 粒子动效相关
    particles: [] as Array<{rotation: number, distance: number}>,
    activeParticles: 0, // 当前活跃的粒子数量
    showRipple: false, // 是否显示涟漪效果
    rippleAnimation: null as any, // 涟漪动画
    
    // 冥想记录相关
    journalContent: "", // 记录内容
    journalHistory: [] as Array<{date: string, content: string, duration: number}> // 记录历史
  },
  
  lifetimes: {
    attached() {
      // 设置音频播放选项，确保可以通过扬声器播放
      wx.setInnerAudioOption({
        obeyMuteSwitch: false, // 忽略系统静音开关
        speakerOn: true, // 使用扬声器播放
        success: () => {
          console.log('音频播放选项设置成功');
        },
        fail: (err) => {
          console.error('音频播放选项设置失败:', err);
        }
      });
      
      // 启用分享按钮
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      });
      
      // 设置屏幕常亮，防止手机自动锁屏
      wx.setKeepScreenOn({
        keepScreenOn: true,
        success: () => {
          console.log('屏幕常亮设置成功');
        },
        fail: (err) => {
          console.error('屏幕常亮设置失败:', err);
        }
      });
      
      // 初始化随机箴言
      this.setRandomWisdom();
      
      // 初始化粒子
      this.initParticles();
      
      // 初始化音频上下文
      this.initAudioContext();
      
      // 初始化时间显示格式
      this.setData({
        displayTime: this.formatTime(this.data.remainingTime)
      });
      
      // 监听屏幕唤醒事件
      wx.onAppShow(this.handleAppShow.bind(this));
    },
    
    detached() {
      // 组件销毁时释放资源
      if (this.data.audioContext) {
        console.log('销毁音频上下文');
        this.data.audioContext.stop();
        this.data.audioContext.destroy();
      }
      
      // 清除计时器
      if (this.data.timer) {
        clearInterval(this.data.timer);
        this.data.timer = null;
      }
      
      // 移除屏幕唤醒事件监听
      wx.offAppShow(this.handleAppShow.bind(this));
      
      // 取消屏幕常亮设置
      wx.setKeepScreenOn({
        keepScreenOn: false,
        success: () => {
          console.log('已取消屏幕常亮设置');
        },
        fail: (err) => {
          console.error('取消屏幕常亮设置失败:', err);
        }
      });
    }
  },
  

  
  methods: {
    // 设置随机箴言
    setRandomWisdom() {
      const randomIndex = Math.floor(Math.random() * this.data.wisdomList.length);
      this.setData({
        currentWisdom: this.data.wisdomList[randomIndex]
      });
    },
    
    // 初始化粒子
    initParticles() {
      const particleCount = 8; // 粒子数量
      const particles = [];
      
      for (let i = 0; i < particleCount; i++) {
        const rotation = (360 / particleCount) * i;
        const distance = 100; // 粒子距离中心的距离
        
        particles.push({
          rotation,
          distance
        });
      }
      
      this.setData({ particles });
    },
    
    // 初始化音频上下文
    initAudioContext() {
      // 预加载所有音频文件
      this.preloadAudios();
    },
    
    // 预加载所有音频文件
    preloadAudios() {
      const audioFiles = {
        meditation: '/assets/sounds/meditation.mp3',
        ding: '/assets/sounds/ding.mp3'
      };
      
      // 创建音频缓存
      const audioCache: Record<string, any> = {};
      
      // 预加载冥想音频
      const meditationAudio = wx.createInnerAudioContext();
      meditationAudio.src = audioFiles.meditation;
      meditationAudio.autoplay = false;
      meditationAudio.obeyMuteSwitch = false; // 忽略系统静音开关
      
      // 添加事件监听
      meditationAudio.onError((res) => {
        console.error('冥想音频加载错误:', res.errMsg);
      });
      
      meditationAudio.onCanplay(() => {
        console.log('冥想音频预加载完成');
      });
      
      // 预加载发送音效
      const dingAudio = wx.createInnerAudioContext();
      dingAudio.src = audioFiles.ding;
      dingAudio.autoplay = false;
      dingAudio.obeyMuteSwitch = false; // 忽略系统静音开关
      
      // 添加事件监听
      dingAudio.onError((res) => {
        console.error('发送音效加载错误:', res.errMsg);
      });
      
      dingAudio.onCanplay(() => {
        console.log('发送音效预加载完成');
      });
      
      // 将音频实例添加到缓存中
      audioCache.meditation = meditationAudio;
      audioCache.ding = dingAudio;
      
      // 保存到数据中
      this.setData({
        audioContext: meditationAudio,
        dingAudio: dingAudio,
        audioCache: audioCache
      });
    },
    
    // 选择冥想时间
    selectTime(e: any) {
      const index = e.currentTarget.dataset.index;
      const selectedTime = this.data.timeOptions[index].value;
      
      this.setData({
        selectedTimeIndex: index,
        remainingTime: selectedTime,
        displayTime: this.formatTime(selectedTime)
      });
    },
    
    // 格式化时间显示
    formatTime(seconds: number) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      // 显示为'00 00'格式，去掉冒号但保留间隙，分钟也使用两位数
      return `${minutes.toString().padStart(2, '0')} ${remainingSeconds.toString().padStart(2, '0')}`;
    },
    
    // 开始/结束冥想
    toggleMeditation() {
      if (this.data.isMeditating) {
        // 结束冥想
        this.endMeditation(false, false); // 手动结束冥想，不播放音效，不是自然结束
      } else {
        // 开始冥想
        this.startMeditation();
      }
    },
    
    // 开始冥想
    startMeditation() {
      // 播放开始音效
      this.playAudio();
      
      // 设置冥想状态
      this.setData({ isMeditating: true });
      
      // 启动计时器
      this.data.timer = setInterval(() => {
        let remainingTime = this.data.remainingTime - 1;
        
        if (remainingTime <= 0) {
          // 时间到，结束冥想，自然结束，播放音效
          this.setData({
            remainingTime: 0,
            displayTime: "0"
          });
          this.endMeditation(true, true);
          return;
        }
        
        this.setData({
          remainingTime,
          displayTime: this.formatTime(remainingTime)
        });
      }, 1000);
    },
    
    // 结束冥想
    endMeditation(playSound: boolean = true, isNaturalEnd: boolean = true) {
      // 清除计时器
      if (this.data.timer) {
        clearInterval(this.data.timer);
        this.data.timer = null;
      }
      
      // 如果是手动结束冥想（playSound为false），立即停止音频播放
      if (!playSound && this.data.audioContext) {
        this.data.audioContext.stop();
      }
      // 播放结束音效，只有在playSound为true时才播放
      else if (playSound) {
        this.playAudio();
      }
      
      // 设置冥想状态
      this.setData({ isMeditating: false });
      
      // 只有在手动结束冥想时才重置时间，自然结束时保持显示为0
      if (!isNaturalEnd) {
        const selectedTime = this.data.timeOptions[this.data.selectedTimeIndex].value;
        this.setData({
          remainingTime: selectedTime,
          displayTime: this.formatTime(selectedTime)
        });
      }
    },
    
    // 播放音效
    playAudio() {
      // 检查音频上下文是否存在
      if (!this.data.audioContext) {
        console.error('音频上下文不存在，重新初始化');
        this.initAudioContext();
        
        // 如果仍然不存在，则显示错误并返回
        if (!this.data.audioContext) {
          wx.showToast({
            title: '音频初始化失败',
            icon: 'none'
          });
          return;
        }
      }
      
      try {
        // 获取系统信息，检查设备平台
        const systemInfo = wx.getSystemInfoSync();
        const isIOS = systemInfo.platform === 'ios';
        
        // 停止当前播放
        this.data.audioContext.stop();
        
        // 重新设置音频源，确保每次播放前都重新加载，使用绝对路径
        this.data.audioContext.src = '/assets/sounds/meditation.mp3';
        
        // 设置音频播放模式，确保在后台也能播放
        this.data.audioContext.obeyMuteSwitch = false; // 忽略系统静音开关
        
        // iOS设备音频质量优化
        if (isIOS) {
          console.log('iOS设备，应用高质量音频播放设置');
          // 设置音频播放参数
          this.data.audioContext.volume = 1.0; // 最大音量
          
          // 重新应用音频设置，确保高质量播放
          wx.setInnerAudioOption({
            obeyMuteSwitch: false,
            speakerOn: true,
            mixWithOther: false, // 不与其他音频混合，提高音质
            success: () => {
              console.log('iOS音频高质量播放设置成功');
            },
            fail: (err) => {
              console.error('iOS音频高质量播放设置失败:', err);
            }
          });
        }
        
        console.log('开始播放音频');
        // 重新播放
        this.data.audioContext.play();
        
        // 监听播放错误
        this.data.audioContext.onError((res: any) => {
          console.error('音频播放出错:', res);
          // 尝试重新初始化并播放
          setTimeout(() => {
            this.initAudioContext();
            this.playAudio();
          }, 1000);
        });
        
        // 监听音频播放完成事件，让音频自然播放完成
        this.data.audioContext.onEnded(() => {
          console.log('音频播放完成');
          // 音频自然播放完成，不需要手动停止
        });
        
        // 设置一个足够长的安全超时时间，确保音频能够完整播放
        // 只有在异常情况下才会触发这个定时器
        setTimeout(() => {
          console.log('音频播放安全检查');
          // 此时音频应该已经播放完成，不需要额外操作
        }, 60000); // 设置60秒的安全时间，确保足够长
      } catch (error) {
        console.error('音频播放错误:', error);
        wx.showToast({
          title: '音频播放失败',
          icon: 'none'
        });
      }
    },
    
    // 更新冥想记录内容
    updateJournalContent(e: any) {
      console.log('输入内容:', e.detail.value); // 添加日志以检查输入值
      this.setData({
        journalContent: e.detail.value
      });
    },
    
    // 保存冥想记录
    saveJournal() {
      if (!this.data.journalContent.trim()) {
        return;
      }
      
      // 创建新记录
      const newJournal = {
        date: formatTime(new Date()),
        content: this.data.journalContent,
        duration: this.data.timeOptions[this.data.selectedTimeIndex].value
      };
      
      // 添加到历史记录 - 不使用展开运算符
      const history = this.data.journalHistory.concat([newJournal]);
      
      // 更新数据
      this.setData({
        journalHistory: history,
        journalContent: ''
      });
      
      // 保存到本地存储
      wx.setStorageSync('meditation_journal_history', JSON.stringify(history));
      
      // 播放发送音效
      this.playDingSound();
      
      // 为粒子添加动效
      this.animateParticles();
      
      // 显示涟漪效果
      this.showRippleEffect();
    },
    
    // 为粒子添加动效
    animateParticles() {
      // 限制粒子数量不超过3个
      const maxParticles = 3;
      
      // 清除之前的动效
      if (this.data.activeParticles > 0) {
        return; // 如果已经有活跃粒子，不再添加新的动效
      }
      
      // 随机选择不超过3个粒子进行动画
      const particleCount = Math.min(maxParticles, this.data.particles.length);
      const activeIndices: number[] = [];
      
      // 随机选择粒子索引
      while (activeIndices.length < particleCount) {
        const randomIndex = Math.floor(Math.random() * this.data.particles.length);
        if (!activeIndices.includes(randomIndex)) {
          activeIndices.push(randomIndex);
        }
      }
      
      // 设置活跃粒子数量
      this.setData({
        activeParticles: particleCount
      });
      
      // 为选中的粒子添加动画
      activeIndices.forEach((index, i) => {
        const animation = wx.createAnimation({
          duration: 1000,
          timingFunction: 'ease',
        });
        
        // 粒子向外扩散然后回到原位
        animation.opacity(1).scale(2, 2).step();
        animation.opacity(0).scale(1, 1).step();
        
        // 应用动画
        const animationKey = `particles[${index}].animation`;
        const dataUpdate = {};
        (dataUpdate as Record<string, any>)[animationKey] = animation.export();
        this.setData(dataUpdate);
        
        // 动画结束后重置
        setTimeout(() => {
          if (i === activeIndices.length - 1) { // 最后一个粒子动画结束
            this.setData({
              activeParticles: 0
            });
          }
        }, 2000);
      });
    },
    
    // 播放发送音效
    playDingSound() {
      // 创建一个新的音频上下文
      const dingAudio = wx.createInnerAudioContext();
      
      // 设置音频源
      dingAudio.src = '/assets/sounds/ding.mp3';
      
      // 添加事件监听
      dingAudio.onError((res) => {
        console.error('发送音效播放错误:', res.errMsg);
      });
      
      // 播放音效
      dingAudio.play();
      
      // 播放完成后销毁实例
      dingAudio.onEnded(() => {
        dingAudio.destroy();
      });
    },
    
    // 显示涟漪效果
    showRippleEffect() {
      // 创建涟漪动画
      const animation = wx.createAnimation({
        duration: 1700,
        timingFunction: 'ease-out'
      });
      
      // 从小到大，从不透明到透明的动画
      animation.scale(15).opacity(0).step();
      
      // 设置涟漪效果为可见，并应用动画
      this.setData({
        showRipple: true,
        rippleAnimation: animation.export()
      });
      
      // 动画结束后隐藏涟漪效果
      setTimeout(() => {
        this.setData({
          showRipple: false
        });
      }, 1700);
    },
    
    // 触摸开始事件
    touchStart(e: any) {
      if (this.data.isMeditating) return; // 冥想中不允许切换时间
      
      this.setData({
        touchStartX: e.touches[0].clientX,
        touchStartY: e.touches[0].clientY
      });
    },
    
    // 触摸移动事件
    touchMove(_e: { preventDefault: () => void; }) {
      if (this.data.isMeditating) return; // 冥想中不允许切换时间
      
      // 不再阻止垂直滑动事件，允许垂直滑动来设置最大/最小时长
      // e.preventDefault();
    },
    
    // 触摸结束事件
    touchEnd(e: any) {
      if (this.data.isMeditating) return; // 冥想中不允许切换时间
      
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const moveDistanceX = touchEndX - this.data.touchStartX;
      const moveDistanceY = touchEndY - this.data.touchStartY;
      
      // 判断是水平滑动还是垂直滑动
      if (Math.abs(moveDistanceX) > Math.abs(moveDistanceY) && Math.abs(moveDistanceX) > 30) {
        // 水平滑动逻辑
        let newIndex = this.data.selectedTimeIndex;
        
        if (moveDistanceX < 0) { // 向左滑动，时间增加
          newIndex = Math.min(this.data.timeOptions.length - 1, newIndex + 1);
        } else { // 向右滑动，时间减少
          newIndex = Math.max(0, newIndex - 1);
        }
        
        // 更新选中的时间
        if (newIndex !== this.data.selectedTimeIndex) {
          const selectedTime = this.data.timeOptions[newIndex].value;
          
          this.setData({
            selectedTimeIndex: newIndex,
            remainingTime: selectedTime,
            displayTime: this.formatTime(selectedTime)
          });
        }
      } else if (Math.abs(moveDistanceY) > Math.abs(moveDistanceX) && Math.abs(moveDistanceY) > 30) {
        // 垂直滑动逻辑
        if (moveDistanceY < 0) { // 向上拨动，显示最小冥想时长
          const minTimeIndex = 0;
          const minTime = this.data.timeOptions[minTimeIndex].value;
          
          this.setData({
            selectedTimeIndex: minTimeIndex,
            remainingTime: minTime,
            displayTime: this.formatTime(minTime)
          });
        } else { // 向下拨动，显示最大冥想时长
          const maxTimeIndex = this.data.timeOptions.length - 1;
          const maxTime = this.data.timeOptions[maxTimeIndex].value;
          
          this.setData({
            selectedTimeIndex: maxTimeIndex,
            remainingTime: maxTime,
            displayTime: this.formatTime(maxTime)
          });
        }
      }
    },
    
    // 处理屏幕唤醒事件
    handleAppShow() {
      console.log('屏幕唤醒，检查音频状态');
      
      // 获取系统信息，检查设备平台
      
      // 如果正在冥想中，重新初始化音频上下文
      if (this.data.isMeditating) {
        // 检查音频上下文是否存在
        if (!this.data.audioContext || this.data.audioContext.paused) {
          console.log('音频已暂停或上下文不存在，重新初始化');
          
          // 重新初始化音频上下文
          this.initAudioContext();
          
          // 不再自动播放音效，只初始化音频上下文
          console.log('应用切回前台，不自动播放音效');
        }
      }
    }
  }
});