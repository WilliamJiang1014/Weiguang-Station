const app = getApp()
const amenities = {
  warm: [
    ['drop', 'Drinking water'],
    ['bolt', 'Charging'],
    ['seat', 'Seating'],
    ['oven', 'Microwave'],
  ],
  relay: [
    ['tool', 'Bike tools'],
    ['umbrella', 'Umbrella loans'],
  ],
  partner: [
    ['drop', 'Free drinking water'],
    ['seat', 'Indoor seating'],
  ],
  toilet: [['access', 'Wheelchair access']],
  sinopec: [
    ['bolt', 'Charging'],
    ['drop', 'Hot water'],
    ['seat', 'Seating'],
  ],
}
Page({
  data: { showDetail: false, stationInfo: {} },
  onLoad(q) {
    const stationInfo = app.stations[q.id] || app.stations[0]
    this.setData({
      stationInfo,
      amenities: amenities[stationInfo.type],
      showDetail: true,
    })
  },
  navigateToStation() {
    app.route(this.data.stationInfo)
  },
  previewPhoto() {
    const url = this.data.stationInfo.photoUrl
    wx.previewImage({ current: url, urls: [url] })
  },
})
