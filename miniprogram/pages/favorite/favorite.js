const app = getApp()
Page({
  data: {
    types: [{ type: 'all', typeName: 'All' }, ...app.stations],
    favorites: [],
    loading: false,
    selectedCategory: 'all',
  },
  onShow() {
    const c = this.data.selectedCategory
    const favorites = app.saved
      .map((id) => app.stations[id])
      .filter((s) => c === 'all' || s.type === c)
      .map((s) => ({
        _id: String(s.id),
        id: s.id,
        typeName: s.typeName,
        station_name: s.name,
        station_address: s.address,
        station_photoUrl: s.photoUrl,
        station_serviceTime: s.serviceTime,
      }))
    this.setData({ favorites, showEmpty: !favorites.length })
  },
  selectCategory(e) {
    this.setData({ selectedCategory: e.currentTarget.dataset.category })
    this.onShow()
  },
  goBack() {
    wx.navigateBack()
  },
  goToMap() {
    app.open('map')
  },
  viewFavoriteDetail(e) {
    app.detail(e.currentTarget.dataset.item.id)
  },
  removeFavorite(e) {
    const id = Number(e.currentTarget.dataset.id)
    if (app.saved.includes(id)) app.toggle(id)
    this.onShow()
  },
  navigateToFavorite(e) {
    app.route(app.stations[e.currentTarget.dataset.item.id])
  },
})
