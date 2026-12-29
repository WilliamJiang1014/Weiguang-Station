const app = getApp()
Page({
  data: {
    announcements: app.notices
      .slice(0, 3)
      .map((notice, i) => ({
        ...notice,
        summary: [
          'Working late? Stop by for water and a break until 9 pm every day.',
          'Get a free bike safety check at the community square from 9 to 11 am.',
          'Ask at the counter to borrow a pump, hex keys or tire levers.',
        ][i],
      })),
  },
  onShow() {
    this.setData({ userInfo: app.user, isLoggedIn: app.logged })
  },
  handleLogin() {
    app.logged = true
    this.onShow()
  },
  goToAnnouncements() {
    app.open('announcements')
  },
  onNoticeTap(e) {
    app.open('announcement-detail', '?id=' + e.currentTarget.dataset.notice._id)
  },
  goToContact() {
    app.info('Contacts', 'Contact details are hidden in this local demo.')
  },
  activity() {
    app.info('Events', 'Event booking is unavailable in this local demo.')
  },
})
