const app = getApp()
Page({
  data: {
    types: app.stations,
    points: app.stations,
    searchKeyword: '',
    showSuggestions: false,
    showTypeSelector: false,
    textData: {},
    selected: 0,
  },
  onShow() {
    this.select(this.data.selected)
  },
  select(id) {
    const s = app.stations[id]
    this.setData({
      selected: id,
      currentType: s.type,
      textData: { name: s.name, desc: s.address },
      isFavorited: app.saved.includes(id),
      showSuggestions: false,
      showTypeSelector: false,
    })
  },
  markertap(e) {
    this.select(Number(e.currentTarget.dataset.id))
  },
  toggleTypeSelector() {
    this.setData({
      showTypeSelector: !this.data.showTypeSelector,
      showSuggestions: false,
    })
  },
  onTypeSelect(e) {
    const points = app.stations.filter(
      (s) => s.type === e.currentTarget.dataset.type,
    )
    this.setData({ points, searchKeyword: '' })
    this.select(points[0].id)
  },
  inputSearch(e) {
    const q = e.detail.value
    this.setData({
      searchKeyword: q,
      searchSuggestions: app.stations.filter((s) =>
        (s.name + s.address + s.typeName)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
      ),
      showSuggestions: !!q,
      showTypeSelector: false,
    })
  },
  onSearchFocus() {
    this.inputSearch({ detail: { value: this.data.searchKeyword } })
  },
  onSearchBlur() {
    setTimeout(() => this.setData({ showSuggestions: false }), 250)
  },
  searchBySuggestion() {
    if (!this.data.searchKeyword.trim()) return this.getPoiData()
    const s = (this.data.searchSuggestions || [])[0]
    if (s) this.locate(s)
    else wx.showToast({ title: 'No results', icon: 'none' })
  },
  selectSuggestion(e) {
    this.locate(e.currentTarget.dataset.suggestion)
  },
  locate(s) {
    this.setData({ points: app.stations, searchKeyword: s.name })
    this.select(s.id)
  },
  getPoiData() {
    this.setData({ points: app.stations, searchKeyword: '' })
    this.select(0)
  },
  goToDetail() {
    app.detail(this.data.selected)
  },
  toggleFavorite() {
    app.toggle(this.data.selected)
    this.select(this.data.selected)
    wx.showToast({
      title: this.data.isFavorited ? 'Saved' : 'Removed',
      icon: 'none',
    })
  },
  startNavigation() {
    app.route(app.stations[this.data.selected])
  },
})
