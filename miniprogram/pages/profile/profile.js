const app = getApp()
Page({
  data: { serviceDays: app.serviceDays, userInfo: {}, isLoggedIn: true },
  onShow() {
    this.setData({
      initial: app.user.nickName.slice(0, 1).toUpperCase(),
      count: app.saved.length,
      userInfo: app.user,
      isLoggedIn: app.logged,
    })
  },
  logout() {
    app.logged = false
    this.onShow()
  },
  login() {
    app.logged = true
    this.onShow()
  },
  editProfile() {
    app.logged ? app.open('edit-profile') : this.login()
  },
  goToFavorite() {
    app.logged ? app.open('favorite') : this.login()
  },
  goToFeedback() {
    app.info('Feedback', 'No feedback is sent from this local demo.')
  },
})
