// announcements.js
Page({
  data: {
    announcements: [], // 所有公告数据
    page: 1, // 当前页码
    pageSize: 4, // 每页数量
    hasMore: true, // 是否还有更多数据
    loading: false, // 是否正在加载
    showBackToTop: false, // 是否显示返回顶部按钮
    statusBarHeight: 0, // 状态栏高度
  },

  onLoad() {
    this.setData({ statusBarHeight: wx.getWindowInfo().statusBarHeight })
  },
  onShow() {
    // 页面显示时刷新数据
    this.refreshData()
  },

  // 获取公告数据
  async getAnnouncements(refresh = false) {
    if (this.data.loading) return

    try {
      this.setData({ loading: true })

      const page = refresh ? 1 : this.data.page + 1
      const result = await getApp().announcements({
        name: 'getAnnouncements',
        data: {
          status: 'active',
          limit: this.data.pageSize * page,
        },
      })

      if (result.result.success) {
        const newAnnouncements = result.result.data

        // 格式化日期
        const formattedAnnouncements = newAnnouncements.map((item) => ({
          ...item,
          created_at: this.formatDate(item.created_at),
        }))

        if (refresh) {
          // 刷新数据
          this.setData({
            announcements: formattedAnnouncements,
            page: 1,
            hasMore: newAnnouncements.length < getApp().notices.length,
          })
        } else {
          // 加载更多
          this.setData({
            announcements: formattedAnnouncements,
            page: page,
            hasMore: newAnnouncements.length < getApp().notices.length,
          })
        }
      } else {
        wx.showToast({
          title: 'Unable to load',
          icon: 'error',
        })
      }
    } catch (error) {
      console.error('获取公告数据失败:', error)
      wx.showToast({
        title: 'Offline',
        icon: 'error',
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 刷新数据
  refreshData() {
    this.getAnnouncements(true)
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore || this.data.loading) return
    this.getAnnouncements()
  },

  // 处理公告点击
  onAnnouncementTap(e) {
    this.openTextAnnouncement(e.currentTarget.dataset.announcement)
  },
  formatDate(dateString) {
    return dateString
  },
  backToTop() {
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300,
    })
  },

  // 页面滚动
  onPageScroll(e) {
    const showBackToTop = e.scrollTop > 300
    if (this.data.showBackToTop !== showBackToTop) {
      this.setData({ showBackToTop })
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.refreshData()
    wx.stopPullDownRefresh()
  },

  // 上拉加载更多
  onReachBottom() {
    this.loadMore()
  },

  // 返回上一页
  goBack() {
    wx.navigateBack({
      delta: 1,
    })
  },

  // 打开文本公告详情
  openTextAnnouncement(announcement) {
    wx.navigateTo({
      url: `/pages/announcement-detail/announcement-detail?id=${announcement._id}&title=${encodeURIComponent(announcement.title)}&content=${encodeURIComponent(this.processContent(announcement.content))}&type=${announcement.type}`,
      success: function (res) {
        console.log('跳转到公告详情页面成功')
      },
      fail: function (err) {
        console.error('跳转失败:', err)
      },
    })
  },

  // 处理内容中的转义字符
  processContent(content) {
    if (!content) return ''

    // 处理常见的转义字符
    return content
      .replace(/\\n/g, '\n') // 将 \\n 转换为 \n
      .replace(/\\t/g, '\t') // 将 \\t 转换为 \t
      .replace(/\\r/g, '\r') // 将 \\r 转换为 \r
      .replace(/\\\\/g, '\\') // 将 \\ 转换为 \
  },
})
