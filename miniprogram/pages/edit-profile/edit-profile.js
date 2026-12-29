const app = getApp()

Page({
  data: {
    userInfo: {
      avatarUrl: '',
      nickName: '',
      gender: '',
      age: '',
      phoneNumber: '',
      description: '',
    },
    showNicknameModal: false,
    showGenderModal: false,
    showAgeModal: false,
    showDescModal: false,
    tempNickname: '',
    tempGender: '',
    tempAge: '',
    tempDescription: '',
    hasChanges: false,
    phoneError: '', // 手机号错误提示
  },

  onLoad() {
    this.setData({
      initial: app.user.nickName.slice(0, 1).toUpperCase(),
      userInfo: { ...app.user },
    })
  },
  saveProfile() {
    if (this.data.phoneError)
      return wx.showToast({ title: 'Check phone', icon: 'none' })
    app.user = { ...this.data.userInfo }
    wx.navigateBack()
  },
  editAge() {
    this.setData({
      showAgeModal: true,
      tempAge: this.data.userInfo.age ? String(this.data.userInfo.age) : '',
    })
  },

  // 年龄输入
  onAgeInput(e) {
    this.setData({
      tempAge: e.detail.value,
    })
  },

  // 确认年龄
  confirmAge() {
    const ageNum = Number(this.data.tempAge)
    if (!this.data.tempAge || isNaN(ageNum) || ageNum <= 0 || ageNum > 120) {
      wx.showToast({ title: 'Invalid age', icon: 'none' })
      return
    }
    this.setData({
      'userInfo.age': ageNum,
      showAgeModal: false,
      hasChanges: true,
    })
  },

  // 选择头像
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail
    this.setData({
      'userInfo.avatarUrl': avatarUrl,
      hasChanges: true,
    })
  },

  // 编辑昵称
  editNickname() {
    this.setData({
      showNicknameModal: true,
      tempNickname: this.data.userInfo.nickName,
    })
  },

  // 昵称输入
  onNicknameInput(e) {
    this.setData({
      tempNickname: e.detail.value,
    })
  },

  // 确认昵称
  confirmNickname() {
    const { tempNickname } = this.data
    if (!tempNickname || !tempNickname.trim()) {
      wx.showToast({
        title: 'Enter a name',
        icon: 'none',
      })
      return
    }

    this.setData({
      'userInfo.nickName': tempNickname.trim(),
      initial: tempNickname.trim().slice(0, 1).toUpperCase(),
      showNicknameModal: false,
      hasChanges: true,
    })
  },

  // 编辑性别
  editGender() {
    this.setData({
      showGenderModal: true,
      tempGender: this.data.userInfo.gender,
    })
  },

  // 选择性别
  selectGender(e) {
    const gender = e.currentTarget.dataset.gender
    this.setData({
      tempGender: gender,
    })
  },

  // 确认性别
  confirmGender() {
    this.setData({
      'userInfo.gender': this.data.tempGender,
      showGenderModal: false,
      hasChanges: true,
    })
  },

  // 手机号输入
  onPhoneInput(e) {
    let val = (e.detail.value || '').replace(/\D/g, '').slice(0, 11)

    // 格式验证提示
    this.validatePhoneNumber(val)

    this.setData({ 'userInfo.phoneNumber': val, hasChanges: true })
  },

  // 手机号格式验证
  validatePhoneNumber(phoneNumber) {
    if (!phoneNumber) {
      // 清空时不显示错误
      this.setData({ phoneError: '' })
      return true
    }

    let errorMsg = ''

    // 检查长度
    if (phoneNumber.length > 0 && phoneNumber.length < 11) {
      errorMsg = 'Enter 11 digits'
    }
    // 检查第一位必须是1
    else if (phoneNumber.length > 0 && phoneNumber[0] !== '1') {
      errorMsg = 'Start with 1'
    }
    // 检查完整格式（11位且第一位是1）
    else if (phoneNumber.length === 11 && !/^1\d{10}$/.test(phoneNumber)) {
      errorMsg = 'Invalid number'
    }

    this.setData({ phoneError: errorMsg })
    return errorMsg === ''
  },

  // 编辑个人简介
  editDescription() {
    this.setData({
      showDescModal: true,
      tempDescription: this.data.userInfo.description,
    })
  },

  // 个人简介输入
  onDescInput(e) {
    this.setData({
      tempDescription: e.detail.value,
    })
  },

  // 确认个人简介
  confirmDescription() {
    this.setData({
      'userInfo.description': this.data.tempDescription,
      showDescModal: false,
      hasChanges: true,
    })
  },

  // 隐藏弹窗
  hideModal() {
    this.setData({
      showNicknameModal: false,
      showGenderModal: false,
      showAgeModal: false,
      showDescModal: false,
    })
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 防止点击模态框内容时关闭弹窗
  },

  // 保存资料
})
