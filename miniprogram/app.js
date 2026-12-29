// Fictional examples for the offline portfolio build.
const notices = [
  [
    'Longer hours at Wenqiao Station',
    'Working a late shift? Wenqiao Station is now open until 9 pm every day.\n\nStop by for drinking water, a phone charger or a place to rest between deliveries. You can also use the microwave to warm up a meal.\n\nFind Wenqiao Station on the map and tap the bookmark to save it for later.',
    'Station hours',
  ],
  [
    'Free bike repairs this Saturday',
    'Bring your bike to the community square between 9 and 11 am. Volunteers will check tires, brakes and lights.',
    'Community',
  ],
  [
    'A new tool kit at Xinyuan Stop',
    'A pump, hex keys and tire levers are available at the counter. Please put them back after use.',
    'Services',
  ],
  [
    'Borrow an umbrella on a rainy day',
    'Several stations now have spare umbrellas. Return yours to the same station after your trip.',
    'Services',
  ],
  [
    'Join our neighborhood book swap',
    'Bring a book to the reading corner and take another one home.',
    'Community',
  ],
  [
    'Explore the new station map',
    'Open the map and filter by service type to find a place to stop.',
    'Station map',
  ],
].map(([title, content, tag], i) => ({
  _id: String(i),
  type: 'text',
  tag,
  title,
  content,
  created_at: 'Oct ' + (26 - i * 2) + ', 2025',
}))
const stations = [
  [
    'warm',
    'Rest station',
    'Wenqiao Station',
    '18 Wenqiao Rd',
    '08:00–21:00',
    'Drinking water, charging points, seating and a microwave',
    26,
    29,
    3,
  ],
  [
    'relay',
    'Service point',
    'Xinyuan Stop',
    '22 Xinyuan Rd',
    '08:30–19:30',
    'Bike tools and umbrellas to borrow',
    68,
    70,
    2,
  ],
  [
    'partner',
    'Partner location',
    'Qinghe Café',
    '66 Wenqiao Rd',
    '09:00–20:00',
    'Free drinking water and indoor seating',
    72,
    16,
    1,
  ],
  [
    'toilet',
    'Restroom',
    'Park Restroom',
    '36 Xinyuan Rd',
    '24 hours',
    'Wheelchair-accessible facilities',
    24,
    78,
    1,
  ],
  [
    'sinopec',
    'Service stop',
    'Riverside Stop',
    '9 Yanhe Rd',
    '07:30–20:00',
    'Charging points, hot water and seating',
    50,
    48,
    1,
  ],
].map(
  (
    [type, typeName, name, address, serviceTime, serviceContent, x, y, k],
    id,
  ) => ({
    id,
    type,
    typeName,
    name,
    short: name,
    address,
    serviceTime,
    serviceContent,
    x,
    y,
    photoUrl: '/images/stations/' + type + '-' + k + '.jpg',
  }),
)
App({
  serviceDays: 36,
  notices,
  stations,
  saved: [0, 1, 2],
  logged: true,
  user: {
    nickName: 'Lin',
    phoneNumber: '',
    age: '',
    gender: '',
    description: 'Delivery rider',
    avatarUrl: '/images/default-avatar.png',
  },
  announcements({ data }) {
    return Promise.resolve({
      result: { success: true, data: notices.slice(0, data.limit) },
    })
  },
  open(p, q = '') {
    wx.navigateTo({ url: '/pages/' + p + '/' + p + q })
  },
  detail(id) {
    this.open('station-detail', '?id=' + id)
  },
  info(title, content) {
    wx.showModal({ title, content, showCancel: false, confirmText: 'OK' })
  },
  route(s) {
    this.info(
      s.name,
      s.address + '\nSample location. Navigation is disabled in this demo.',
    )
  },
  toggle(id) {
    this.saved = this.saved.includes(id)
      ? this.saved.filter((v) => v !== id)
      : [id, ...this.saved]
  },
})
