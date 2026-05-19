// ===== Default Exercise Data =====
const DEFAULT_EXERCISES = [
  {
    "id": "ex_001",
    "type": "颈部",
    "equipment": "弹力带",
    "name": "弹力带面拉",
    "description": "将弹力带固定，眼睛水平高度，双手抓两端拉向面部，肘部外开，停顿1秒",
    "beginnerSets": "15次×3组",
    "advancedSets": "15次×4组",
    "progression": "绳索面拉",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_002",
    "type": "颈部",
    "equipment": "泡沫轴",
    "name": "泡沫轴上背部放松",
    "description": "仰卧将泡沫轴置于上背部，双手托头，轻缓滚动上背部",
    "beginnerSets": "滚动60秒×2组",
    "advancedSets": "滚动90秒×3组",
    "progression": "花生球放松",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_003",
    "type": "颈部",
    "equipment": "瑜伽垫",
    "name": "门框胸部拉伸",
    "description": "站门框前，小臂贴门框（90°），身体重心前移，感受胸部拉伸",
    "beginnerSets": "30秒×2组",
    "advancedSets": "30秒×3组",
    "progression": "墙角拉伸",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_004",
    "type": "颈部",
    "equipment": "弹力带",
    "name": "收下巴训练",
    "description": "坐直，手指放下巴，轻轻将下巴向后推，保持5秒",
    "beginnerSets": "15次×2组",
    "advancedSets": "15次×3组",
    "progression": "抗阻收下巴",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_005",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "平板支撑",
    "description": "肘部支撑身体呈一条直线，收紧腹部，不要塌腰",
    "beginnerSets": "45秒×2组",
    "advancedSets": "60秒×3组",
    "progression": "单腿平板",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_006",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "死虫式（Dead Bug）",
    "description": "仰卧双腿抬起（大腿垂直地面），对侧手和脚延伸，核心稳定",
    "beginnerSets": "每边10次×2组",
    "advancedSets": "每边12次×3组",
    "progression": "死虫式+药球",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_007",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "鸟狗式",
    "description": "四点跪姿，对侧手+腿伸展，躯干稳定不塌腰",
    "beginnerSets": "每边10次×2组",
    "advancedSets": "每边12次×3组",
    "progression": "负重鸟狗式",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_008",
    "type": "腰腹",
    "equipment": "哑铃",
    "name": "农夫行走",
    "description": "双手握哑铃，自然站立，收紧核心，快走30-60秒",
    "beginnerSets": "30秒×2组",
    "advancedSets": "60秒×3组",
    "progression": "负重农夫行走",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_009",
    "type": "腰腹",
    "equipment": "杠铃",
    "name": "杠铃卷腹（Ab Wheel替代）",
    "description": "跪姿双手握杠铃杆，滚动向前，腹肌发力收回",
    "beginnerSets": "12次×2组",
    "advancedSets": "15次×3组",
    "progression": "药球卷腹",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_010",
    "type": "手臂",
    "equipment": "龙门架",
    "name": "龙门架绳索下压",
    "description": "高位滑轮配绳索，手心向下握，手肘固定，将绳索压到底",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单手下压",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_011",
    "type": "手臂",
    "equipment": "龙门架",
    "name": "龙门架弯举",
    "description": "低位滑轮配直杆或EZ杆，手心向上弯举，孤立二头肌发力",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "EZ杆弯举",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_012",
    "type": "手臂",
    "equipment": "哑铃",
    "name": "哑铃锤式弯举",
    "description": "手心相对握哑铃，二头发力弯举，掌心始终相对",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "交替锤式弯举",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_013",
    "type": "手臂",
    "equipment": "哑铃",
    "name": "哑铃颈后臂屈伸",
    "description": "坐姿双手托哑铃于头后，肱三头肌发力伸直手臂",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单手颈后臂屈伸",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_014",
    "type": "手臂",
    "equipment": "龙门架",
    "name": "龙门架过头臂屈伸",
    "description": "单手握低位滑轮把手，上举手臂（伸直），三头肌发力下压",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "绳索过头臂屈伸",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_015",
    "type": "手臂",
    "equipment": "史密斯架",
    "name": "窄距俯卧撑（脚垫高）",
    "description": "史密斯架杠铃下方做窄距俯卧撑，重点练三头",
    "beginnerSets": "10次×3组",
    "advancedSets": "15次×4组",
    "progression": "负重俯卧撑",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_016",
    "type": "肩背",
    "equipment": "龙门架",
    "name": "龙门架高位下拉",
    "description": "宽握距，手肘微屈，背阔肌发力将横杆拉至锁骨位置",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "宽距高位下拉",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_017",
    "type": "肩背",
    "equipment": "龙门架",
    "name": "龙门架单臂划船",
    "description": "单手握低位滑轮把手，俯身约45°，背肌发力将把手拉向髋部",
    "beginnerSets": "每边12次×3组",
    "advancedSets": "每边15次×4组",
    "progression": "哑铃单臂划船",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_018",
    "type": "肩背",
    "equipment": "哑铃",
    "name": "哑铃俯身飞鸟",
    "description": "俯身约45°，双手握哑铃，手肘微屈，向两侧打开肩后束",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "俯身绳索飞鸟",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_019",
    "type": "肩背",
    "equipment": "哑铃",
    "name": "哑铃坐姿推举",
    "description": "坐姿双手握哑铃于肩侧，垂直向上推举，手肘不要完全锁死",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "阿诺德推举",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_020",
    "type": "肩背",
    "equipment": "蝴蝶机",
    "name": "蝴蝶机反向飞鸟",
    "description": "调整坐垫至身体贴合，手握把手向前伸，肩后束发力向后夹",
    "beginnerSets": "15次×3组",
    "advancedSets": "20次×4组",
    "progression": "俯身绳索飞鸟",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_021",
    "type": "肩背",
    "equipment": "弹力带",
    "name": "弹力带面拉（Face Pull）",
    "description": "将弹力带固定于眼睛高度，握两端拉向面部，肘部外开",
    "beginnerSets": "15次×3组",
    "advancedSets": "20次×4组",
    "progression": "绳索面拉",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_022",
    "type": "肩背",
    "equipment": "史密斯架",
    "name": "史密斯架俯身划船",
    "description": "双手握杠铃，俯身约45°，背肌发力将杠铃拉至下腹位置",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "T杠划船",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_023",
    "type": "臀腿",
    "equipment": "哈克机",
    "name": "哈克机深蹲",
    "description": "脚踩踏板与肩同宽，下蹲至大腿平行地面，蹬地起身",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单腿哈克深蹲",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_024",
    "type": "臀腿",
    "equipment": "哈克机",
    "name": "哈克机罗马尼亚硬拉",
    "description": "背靠机器，双手扶固定把，屈髋俯身，腘绳肌发力站起",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单腿罗马尼亚硬拉",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_025",
    "type": "臀腿",
    "equipment": "髋外展器械",
    "name": "髋外展侧卧蚌式",
    "description": "侧卧髋外展器械，膝盖抵抗阻力外展，顶峰停顿1秒",
    "beginnerSets": "15次×3组",
    "advancedSets": "20次×4组",
    "progression": "弹力带侧步走",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_026",
    "type": "臀腿",
    "equipment": "杠铃",
    "name": "杠铃罗马尼亚硬拉",
    "description": "杠铃置于地面，手握杠铃，屈髋俯身，蹬地起身",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "单腿罗马尼亚硬拉",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_027",
    "type": "臀腿",
    "equipment": "哑铃",
    "name": "哑铃箭步蹲",
    "description": "双手持哑铃，向前迈大步，下蹲至前腿大腿平行地面",
    "beginnerSets": "每边12次×3组",
    "advancedSets": "每边15次×4组",
    "progression": "保加利亚分腿蹲",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_028",
    "type": "臀腿",
    "equipment": "壶铃",
    "name": "壶铃硬拉+摆荡",
    "description": "双手捧壶铃，屈髋将壶铃置于双腿间，蹬地摆荡至胸口高度",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单手壶铃摆荡",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_029",
    "type": "臀腿",
    "equipment": "史密斯架",
    "name": "史密斯架颈后深蹲",
    "description": "杠铃置于斜方肌上，下蹲，蹬地起身，膝盖勿内扣",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "前蹲",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_030",
    "type": "臀腿",
    "equipment": "杠铃",
    "name": "杠铃臀冲",
    "description": "上背部靠凳，杠铃置于髋部，腹部和臀肌发力将髋部上推",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单腿臀冲",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_031",
    "type": "胸",
    "equipment": "蝴蝶机",
    "name": "蝴蝶机飞鸟",
    "description": "坐姿双手握蝴蝶机把手，肩水平外展，胸部发力合拢",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "单臂飞鸟",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_032",
    "type": "胸",
    "equipment": "哑铃",
    "name": "哑铃卧推",
    "description": "仰卧双手握哑铃，胸部发力上推，手肘微屈不要锁死",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "上斜哑铃卧推",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_033",
    "type": "胸",
    "equipment": "哑铃",
    "name": "哑铃上斜卧推",
    "description": "躺上斜凳30°，双手推哑铃，感受上胸发力",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "下斜卧推",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_034",
    "type": "胸",
    "equipment": "龙门架",
    "name": "龙门架下胸飞鸟",
    "description": "双手握低位滑轮把手，向前跨一步，胸部发力将手合拢于胸前",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "低位绳索飞鸟",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_035",
    "type": "胸",
    "equipment": "史密斯架",
    "name": "史密斯架上斜卧推",
    "description": "调整史密斯架斜凳，将杠铃从锁骨位置推起",
    "beginnerSets": "10次×3组",
    "advancedSets": "12次×4组",
    "progression": "杠铃平板卧推",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_036",
    "type": "松解",
    "equipment": "泡沫轴",
    "name": "泡沫轴股四头肌放松",
    "description": "俯卧将泡沫轴置于大腿前侧，缓慢滚动至酸痛点停留",
    "beginnerSets": "60秒×2组",
    "advancedSets": "90秒×3组",
    "progression": "花生球按压",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_037",
    "type": "松解",
    "equipment": "泡沫轴",
    "name": "泡沫轴髂胫束放松",
    "description": "侧卧将泡沫轴置于大腿外侧，从膝上滚至髋部",
    "beginnerSets": "60秒×2组",
    "advancedSets": "90秒×3组",
    "progression": "按压球",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_038",
    "type": "松解",
    "equipment": "泡沫轴",
    "name": "泡沫轴背阔肌放松",
    "description": "侧卧将泡沫轴置于腋下身体侧面，缓慢滚动背阔肌",
    "beginnerSets": "60秒×2组",
    "advancedSets": "90秒×3组",
    "progression": "花生球",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_039",
    "type": "松解",
    "equipment": "泡沫轴",
    "name": "泡沫轴胸椎灵活性",
    "description": "仰卧泡沫轴置于胸椎下方，双手托头，轻缓旋转胸椎",
    "beginnerSets": "10次×2组",
    "advancedSets": "15次×3组",
    "progression": "猫牛式",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_040",
    "type": "松解",
    "equipment": "筋膜球",
    "name": "筋膜球肩胛骨间放松",
    "description": "将筋膜球置于肩胛骨之间，靠墙站立体上下滚动",
    "beginnerSets": "60秒×2组",
    "advancedSets": "90秒×3组",
    "progression": "花生球",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_041",
    "type": "松解",
    "equipment": "瑜伽垫",
    "name": "仰卧臀部筋膜球按压",
    "description": "坐姿将筋膜球置于臀部下方，缓慢按压滚动",
    "beginnerSets": "60秒×2组",
    "advancedSets": "90秒×3组",
    "progression": "拉伸替代",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_042",
    "type": "有氧",
    "equipment": "跑步机",
    "name": "跑步机慢跑",
    "description": "热身5分钟后，保持有氧心率区间匀速跑",
    "beginnerSets": "20分钟",
    "advancedSets": "30-40分钟",
    "progression": "HIIT跑步",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_043",
    "type": "有氧",
    "equipment": "爬楼机",
    "name": "爬楼机有氧",
    "description": "双手握扶手，保持稳定节奏爬楼，注意膝盖保护",
    "beginnerSets": "20分钟",
    "advancedSets": "30分钟",
    "progression": "负重爬楼",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_044",
    "type": "有氧",
    "equipment": "跑步机",
    "name": "跑步机HIIT",
    "description": "1分钟冲刺跑+1分钟走路恢复，重复10-15轮",
    "beginnerSets": "20分钟",
    "advancedSets": "25-30分钟",
    "progression": "冲刺间歇",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_045",
    "type": "有氧",
    "equipment": "爬楼机",
    "name": "爬楼机HIIT",
    "description": "30秒全力+30秒慢速恢复，重复10-15轮",
    "beginnerSets": "15分钟",
    "advancedSets": "20分钟",
    "progression": "高强度间歇",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_046",
    "type": "腰腹",
    "equipment": "龙门架",
    "name": "悬挂提膝",
    "description": "",
    "beginnerSets": "8次 x 4组",
    "advancedSets": "10次 x 4组",
    "progression": "",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_047",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "登山者（Mountain Climber）",
    "description": "平板支撑姿势，交替将膝盖快速提向胸部，保持核心稳定",
    "beginnerSets": "每边20次×3组",
    "advancedSets": "每边30次×4组",
    "progression": "负重登山者",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_048",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "侧平板支撑",
    "description": "侧卧肘撑，身体呈直线，感受到侧腹发力",
    "beginnerSets": "每边20秒×2组",
    "advancedSets": "每边45秒×3组",
    "progression": "侧平板髋下沉",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_049",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "仰卧举腿",
    "description": "仰卧双手放于臀部两侧，双腿伸直向上抬至90°，缓慢下放",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "悬垂举腿",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_050",
    "type": "腰腹",
    "equipment": "瑜伽垫",
    "name": "V字卷腹（V-Ups）",
    "description": "仰卧，同时抬起上半身和双腿形成V字，手触脚尖",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "负重V字卷腹",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_051",
    "type": "腰腹",
    "equipment": "龙门架",
    "name": "龙门架跪姿卷腹",
    "description": "高位滑轮配绳索，跪姿双手握绳索于头后，腹部发力卷曲脊柱",
    "beginnerSets": "12次×3组",
    "advancedSets": "15次×4组",
    "progression": "站姿绳索卷腹",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_052",
    "type": "腰腹",
    "equipment": "龙门架",
    "name": "龙门架伐木者（Wood Chop）",
    "description": "高位滑轮配手柄，双手握手柄，对角线向下拉，核心抗旋转",
    "beginnerSets": "每边12次×3组",
    "advancedSets": "每边15次×4组",
    "progression": "单手伐木",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_053",
    "type": "腰腹",
    "equipment": "龙门架",
    "name": "龙门架 Pallof 抗旋转",
    "description": "侧对龙门架，双手握手柄于胸前，对抗拉力保持躯干稳定",
    "beginnerSets": "每边20秒×3组",
    "advancedSets": "每边30秒×4组",
    "progression": "单手Pallof",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_054",
    "type": "腰腹",
    "equipment": "哑铃",
    "name": "哑铃侧屈（Side Bend）",
    "description": "站姿一手握哑铃，另一手放于头后，向握哑铃侧弯曲躯干",
    "beginnerSets": "每边15次×2组",
    "advancedSets": "每边20次×3组",
    "progression": "单手侧屈",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_055",
    "type": "腰腹",
    "equipment": "壶铃",
    "name": "壶铃土耳其起立",
    "description": "仰卧开始，持壶铃逐步站起来再回到仰卧，全程核心稳定",
    "beginnerSets": "每边3次×2组",
    "advancedSets": "每边5次×3组",
    "progression": "标准土耳其起立",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  },
  {
    "id": "ex_056",
    "type": "腰腹",
    "equipment": "杠铃",
    "name": "杠铃侧平板支撑（Barbell Side Plank）",
    "description": "侧卧，双脚置于杠铃杆下方固定，肘撑地将髋部抬起",
    "beginnerSets": "每边20秒×2组",
    "advancedSets": "每边30秒×3组",
    "progression": "负重侧平板",
    "notes": "",
    "defaultSets": 4,
    "defaultMode": "reps",
    "defaultReps": 12,
    "defaultTime": 30,
    "defaultRest": 60
  }
];

// ===== Audio Module =====
const Audio = {
    ctx: null,
    
    init() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    },
    
    beep(duration, frequency) {
        if (!this.ctx) this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.frequency.value = frequency;
        osc.type = 'sine';
        gain.gain.value = 0.3;
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration / 1000);
        osc.start();
        osc.stop(this.ctx.currentTime + duration / 1000);
    },
    
    countdownBeep() {
        this.beep(150, 800);
    },
    
    goBeep() {
        this.beep(400, 1000);
    },
    
    vibrate(pattern) {
        if (navigator.vibrate) {
            navigator.vibrate(pattern);
        }
    }
};

// ===== Main App =====
const App = {
    // State
    exercises: [],
    history: [],
    currentPage: 'home',
    trainingState: null,
    timerInterval: null,
    timerRemaining: 0,
    selectedTypes: [],
    selectedExercises: [],
    exerciseConfigs: {},
    currentExerciseIndex: -1,
    currentSetIndex: 0,
    exerciseProgress: {},  // { exerciseId: { currentSet: 0, completed: false } }
    restAfterExercise: false, // true = rest after exercise complete, false = rest between sets
    trainingStartTime: null,
    audioInitialized: false,
    
    // ===== Lifecycle =====
    init() {
        // Check password lock first
        this.checkLock();
    },
    
    // ===== Password Lock =====
    _hashPwd(pwd) {
        // Simple hash using SubtleCrypto (async not available in sync context)
        // Use a basic string hash for client-side lock
        let hash = 0;
        for (let i = 0; i < pwd.length; i++) {
            const c = pwd.charCodeAt(i);
            hash = ((hash << 5) - hash) + c;
            hash |= 0;
        }
        return 'h:' + hash;
    },
    
    checkLock() {
        const saved = localStorage.getItem('fit_lock_pwd');
        const lockScreen = document.getElementById('lock-screen');
        const subtitle = document.getElementById('lock-subtitle');
        const hint = document.getElementById('lock-hint');
        const input = document.getElementById('lock-password');
        
        if (!saved) {
            // No password set yet → set one
            lockScreen.style.display = 'flex';
            subtitle.textContent = '设置访问密码';
            hint.textContent = '首次使用，请设置一个密码保护你的数据';
            input.placeholder = '设置密码（4-20位）';
            document.getElementById('lock-btn').textContent = '确认设置';
            input.focus();
        } else {
            // Password exists → verify
            lockScreen.style.display = 'flex';
            subtitle.textContent = '输入密码解锁';
            hint.textContent = '';
            input.placeholder = '请输入密码';
            document.getElementById('lock-btn').textContent = '解锁';
            input.focus();
        }
        
        // Enter key support
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.handleLock();
        });
    },
    
    handleLock() {
        const input = document.getElementById('lock-password');
        const hint = document.getElementById('lock-hint');
        const saved = localStorage.getItem('fit_lock_pwd');
        const pwd = input.value.trim();
        
        if (!pwd) {
            input.classList.add('error');
            setTimeout(() => input.classList.remove('error'), 500);
            hint.textContent = '请输入密码';
            return;
        }
        
        if (!saved) {
            // Setting password for the first time
            if (pwd.length < 4) {
                input.classList.add('error');
                setTimeout(() => input.classList.remove('error'), 500);
                hint.textContent = '密码至少4位';
                return;
            }
            // Check if confirming
            const confirmPwd = this._pendingPwd;
            if (!confirmPwd) {
                // First input → ask to confirm
                this._pendingPwd = pwd;
                input.value = '';
                document.getElementById('lock-subtitle').textContent = '确认密码';
                hint.textContent = '请再次输入密码确认';
                input.placeholder = '再次输入密码';
                document.getElementById('lock-btn').textContent = '确认';
                return;
            }
            // Confirm input
            if (pwd !== confirmPwd) {
                input.classList.add('error');
                setTimeout(() => input.classList.remove('error'), 500);
                hint.textContent = '两次密码不一致，请重新设置';
                this._pendingPwd = null;
                input.value = '';
                document.getElementById('lock-subtitle').textContent = '设置访问密码';
                hint.textContent = '';
                input.placeholder = '设置密码（4-20位）';
                document.getElementById('lock-btn').textContent = '确认设置';
                return;
            }
            // Save hashed password
            localStorage.setItem('fit_lock_pwd', this._hashPwd(pwd));
            this._pendingPwd = null;
            this.unlockApp();
        } else {
            // Verify password
            if (this._hashPwd(pwd) !== saved) {
                input.classList.add('error');
                setTimeout(() => input.classList.remove('error'), 500);
                hint.textContent = '密码错误';
                input.value = '';
                input.focus();
                return;
            }
            this.unlockApp();
        }
    },
    
    unlockApp() {
        const lockScreen = document.getElementById('lock-screen');
        lockScreen.classList.add('hidden');
        setTimeout(() => { lockScreen.style.display = 'none'; }, 400);
        
        // Now init the app
        this.loadExercises();
        this.loadHistory();
        this.updateStats();
        this.renderRecentTrainings();
        this.renderTypeTabs();
        
        // Navigate to initial page
        const hash = window.location.hash.slice(1);
        if (hash && ['home', 'training', 'exercises', 'history'].includes(hash)) {
            this.navigate(hash);
        }
    },
    
    changePassword() {
        const saved = localStorage.getItem('fit_lock_pwd');
        if (!saved) return;
        
        const html = `
            <div class="form-group">
                <label class="form-label">当前密码</label>
                <input type="password" id="cp-old" class="config-input" style="width:100%;text-align:left" autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">新密码（4-20位）</label>
                <input type="password" id="cp-new" class="config-input" style="width:100%;text-align:left" autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">确认新密码</label>
                <input type="password" id="cp-confirm" class="config-input" style="width:100%;text-align:left" autocomplete="off">
            </div>
            <button class="btn btn-primary btn-block" style="margin-top:16px" onclick="App.doChangePassword()">确认修改</button>
        `;
        
        this.openModal('修改密码', html);
    },
    
    doChangePassword() {
        const saved = localStorage.getItem('fit_lock_pwd');
        const old = document.getElementById('cp-old').value;
        const newP = document.getElementById('cp-new').value;
        const confirm = document.getElementById('cp-confirm').value;
        
        if (this._hashPwd(old) !== saved) {
            alert('当前密码错误');
            return;
        }
        if (newP.length < 4) {
            alert('新密码至少4位');
            return;
        }
        if (newP !== confirm) {
            alert('两次新密码不一致');
            return;
        }
        
        localStorage.setItem('fit_lock_pwd', this._hashPwd(newP));
        this.closeModal();
        alert('密码修改成功！');
    },
    
    removePassword() {
        const saved = localStorage.getItem('fit_lock_pwd');
        if (!saved) return;
        
        const html = `
            <div class="form-group">
                <label class="form-label">输入当前密码以关闭密码锁</label>
                <input type="password" id="rp-old" class="config-input" style="width:100%;text-align:left" autocomplete="off">
            </div>
            <button class="btn btn-primary btn-block" style="margin-top:16px" onclick="App.doRemovePassword()">确认关闭</button>
        `;
        
        this.openModal('关闭密码锁', html);
    },
    
    doRemovePassword() {
        const saved = localStorage.getItem('fit_lock_pwd');
        const old = document.getElementById('rp-old').value;
        if (this._hashPwd(old) !== saved) {
            alert('密码错误');
            return;
        }
        localStorage.removeItem('fit_lock_pwd');
        this.closeModal();
        alert('密码锁已关闭');
    },
    
    // ===== Navigation =====
    navigate(page) {
        this.currentPage = page;
        
        // Update nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });
        
        // Update pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.toggle('active', p.id === `page-${page}`);
        });
        
        // Reset training state when navigating away
        if (page !== 'training') {
            this.resetTrainingState();
        }
        
        // Render page-specific content
        if (page === 'exercises') {
            this.renderExerciseList();
            this.renderTypeTabs();
        } else if (page === 'history') {
            this.renderHistory();
        } else if (page === 'training') {
            this.initTrainingPage();
        }
        
        window.location.hash = page;
    },
    
    toggleSettings() {
        const panel = document.getElementById('settings-panel');
        const arrow = document.getElementById('settings-arrow');
        if (panel.style.display === 'none') {
            panel.style.display = 'block';
            arrow.style.transform = 'rotate(90deg)';
        } else {
            panel.style.display = 'none';
            arrow.style.transform = 'rotate(0deg)';
        }
    },
    
    // ===== Exercise Management =====
    loadExercises() {
        const stored = localStorage.getItem('exercises');
        if (stored) {
            try {
                this.exercises = JSON.parse(stored);
            } catch (e) {
                this.exercises = [...DEFAULT_EXERCISES];
            }
        } else {
            this.exercises = [...DEFAULT_EXERCISES];
        }
    },
    
    saveExercises() {
        localStorage.setItem('exercises', JSON.stringify(this.exercises));
    },
    
    getExerciseTypes() {
        const types = new Set();
        this.exercises.forEach(ex => {
            if (ex.type) types.add(ex.type);
        });
        return Array.from(types).sort();
    },
    
    renderTypeTabs() {
        const types = this.getExerciseTypes();
        const tabs = document.getElementById('type-tabs');
        if (!tabs) return;
        
        tabs.innerHTML = `<button class="type-tab active" data-type="all">全部</button>` +
            types.map(type => `<button class="type-tab" data-type="${type}">${type}</button>`).join('');
        
        tabs.querySelectorAll('.type-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.querySelectorAll('.type-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.filterExercises();
            });
        });
    },
    
    renderExerciseList(filterType = 'all') {
        const list = document.getElementById('exercise-list');
        if (!list) return;
        
        const search = document.getElementById('exercise-search')?.value?.toLowerCase() || '';
        
        let filtered = this.exercises;
        if (filterType !== 'all') {
            filtered = filtered.filter(ex => ex.type === filterType);
        }
        if (search) {
            filtered = filtered.filter(ex => 
                ex.name?.toLowerCase().includes(search) ||
                ex.equipment?.toLowerCase().includes(search) ||
                ex.type?.toLowerCase().includes(search)
            );
        }
        
        if (filtered.length === 0) {
            list.innerHTML = '<p class="empty-text">没有找到匹配的动作</p>';
            return;
        }
        
        list.innerHTML = filtered.map(ex => `
            <div class="exercise-card" data-id="${ex.id}">
                <div class="exercise-card-header">
                    <div>
                        <div class="exercise-card-title">${ex.name || '未命名'}</div>
                        <div class="exercise-card-meta">${ex.type || ''} ${ex.equipment ? '· ' + ex.equipment : ''}</div>
                    </div>
                    <div class="exercise-card-actions">
                        <button class="exercise-card-btn" onclick="App.quickTrain('${ex.id}')" title="快速训练">🏋️</button>
                        <button class="exercise-card-btn" onclick="App.setDefaultConfig('${ex.id}')" title="设置默认参数">⚙️</button>
                        <button class="exercise-card-btn" onclick="App.editExercise('${ex.id}')">✏️</button>
                        <button class="exercise-card-btn delete" onclick="App.deleteExercise('${ex.id}')">🗑️</button>
                    </div>
                </div>
                ${ex.description ? `<div class="exercise-card-description">${ex.description}</div>` : ''}
                <div class="exercise-card-defaults">${this.formatDefaults(ex)}</div>
            </div>
        `).join('');
    },
    
    formatDefaults(ex) {
        const sets = ex.defaultSets || 4;
        const mode = ex.defaultMode || 'reps';
        const val = mode === 'time' ? `${ex.defaultTime || 30}秒` : `${ex.defaultReps || 12}次`;
        const rest = ex.defaultRest || 60;
        return `${sets}组 × ${val} · 休息${rest}秒`;
    },
    
    // ===== Feature: Quick Train from Exercise Library =====
    quickTrain(id) {
        const ex = this.exercises.find(e => e.id === id);
        if (!ex) return;
        
        const sets = ex.defaultSets || 4;
        const mode = ex.defaultMode || 'reps';
        const reps = ex.defaultReps || 12;
        const time = ex.defaultTime || 30;
        const rest = ex.defaultRest || 60;
        
        const title = `快速训练：${ex.name}`;
        const body = `
            <form id="quick-train-form">
                <div class="config-card" style="margin-bottom:0">
                    <div class="config-card-header">
                        <div>
                            <div class="config-card-title">${ex.name}</div>
                            <div class="config-card-subtitle">${ex.type || ''} ${ex.equipment ? '· ' + ex.equipment : ''}</div>
                        </div>
                    </div>
                    <div class="config-row">
                        <div class="config-group">
                            <label class="config-label">组数</label>
                            <input type="number" class="config-input" id="qt-sets" value="${sets}" min="1" max="10">
                        </div>
                        <div class="config-group">
                            <label class="config-label">组间休息(秒)</label>
                            <input type="number" class="config-input" id="qt-rest" value="${rest}" min="10" max="300" step="10">
                        </div>
                    </div>
                    <div class="config-row">
                        <div class="config-group">
                            <label class="config-label">训练模式</label>
                            <div class="mode-toggle">
                                <button type="button" class="mode-btn ${mode === 'reps' ? 'active' : ''}" onclick="App.qtSetMode('reps')">次数</button>
                                <button type="button" class="mode-btn ${mode === 'time' ? 'active' : ''}" onclick="App.qtSetMode('time')">时间</button>
                            </div>
                        </div>
                        <div class="config-group" id="qt-value-group">
                            <label class="config-label" id="qt-value-label">${mode === 'time' ? '每组时间(秒)' : '每组次数'}</label>
                            <input type="number" class="config-input" id="qt-value" value="${mode === 'time' ? time : reps}" min="1" max="300">
                        </div>
                    </div>
                </div>
                <div class="form-actions" style="margin-top:16px">
                    <button type="button" class="btn btn-secondary" onclick="App.closeModal()">取消</button>
                    <button type="submit" class="btn btn-primary">🏋️ 开始训练</button>
                </div>
            </form>
        `;
        
        this._qtMode = mode;
        this._qtExerciseId = id;
        this.openModal(title, body);
        
        document.getElementById('quick-train-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.startQuickTrain();
        });
    },
    
    qtSetMode(mode) {
        this._qtMode = mode;
        document.querySelectorAll('#quick-train-form .mode-btn').forEach(b => b.classList.remove('active'));
        document.querySelector(`#quick-train-form .mode-btn:nth-child(${mode === 'reps' ? '1' : '2'})`)?.classList.add('active');
        document.getElementById('qt-value-label').textContent = mode === 'time' ? '每组时间(秒)' : '每组次数';
        const ex = this.exercises.find(e => e.id === this._qtExerciseId);
        document.getElementById('qt-value').value = mode === 'time' ? (ex?.defaultTime || 30) : (ex?.defaultReps || 12);
    },
    
    startQuickTrain() {
        const id = this._qtExerciseId;
        const ex = this.exercises.find(e => e.id === id);
        if (!ex) return;
        
        const sets = parseInt(document.getElementById('qt-sets')?.value) || 4;
        const rest = parseInt(document.getElementById('qt-rest')?.value) || 60;
        const mode = this._qtMode || 'reps';
        const reps = parseInt(document.getElementById('qt-value')?.value) || 12;
        const time = parseInt(document.getElementById('qt-value')?.value) || 30;
        
        // Setup training state
        this.selectedTypes = [ex.type || ''];
        this.selectedExercises = [id];
        this.exerciseConfigs = {};
        this.exerciseConfigs[id] = { sets, mode, reps, time, rest };
        this.exerciseProgress = {};
        
        this.closeModal();
        
        // Navigate to training page and start
        this.navigate('training');
        document.getElementById('training-config').style.display = 'none';
        document.getElementById('training-execution').style.display = 'flex';
        document.getElementById('training-summary').style.display = 'none';
        
        this.currentExerciseIndex = -1;
        this.currentSetIndex = 0;
        this.trainingStartTime = Date.now();
        
        // Initialize audio
        if (!this.audioInitialized) {
            Audio.init();
            this.audioInitialized = true;
        }
        
        this.renderExerciseQueue();
        document.getElementById('training-current').innerHTML = '<div class="training-waiting"><p>👆 点击上方动作开始训练</p></div>';
    },
    
    // ===== Feature: Set Default Config for Exercise =====
    setDefaultConfig(id) {
        const ex = this.exercises.find(e => e.id === id);
        if (!ex) return;
        
        const sets = ex.defaultSets || 4;
        const mode = ex.defaultMode || 'reps';
        const reps = ex.defaultReps || 12;
        const time = ex.defaultTime || 30;
        const rest = ex.defaultRest || 60;
        
        const title = `设置默认参数：${ex.name}`;
        const body = `
            <form id="default-config-form">
                <div class="config-card" style="margin-bottom:0">
                    <div class="config-row">
                        <div class="config-group">
                            <label class="config-label">默认组数</label>
                            <input type="number" class="config-input" id="dc-sets" value="${sets}" min="1" max="10">
                        </div>
                        <div class="config-group">
                            <label class="config-label">默认休息(秒)</label>
                            <input type="number" class="config-input" id="dc-rest" value="${rest}" min="10" max="300" step="10">
                        </div>
                    </div>
                    <div class="config-row">
                        <div class="config-group">
                            <label class="config-label">训练模式</label>
                            <div class="mode-toggle">
                                <button type="button" class="mode-btn ${mode === 'reps' ? 'active' : ''}" onclick="App.dcSetMode('reps')">次数</button>
                                <button type="button" class="mode-btn ${mode === 'time' ? 'active' : ''}" onclick="App.dcSetMode('time')">时间</button>
                            </div>
                        </div>
                        <div class="config-group" id="dc-value-group">
                            <label class="config-label" id="dc-value-label">${mode === 'time' ? '默认时间(秒)' : '默认次数'}</label>
                            <input type="number" class="config-input" id="dc-value" value="${mode === 'time' ? time : reps}" min="1" max="300">
                        </div>
                    </div>
                </div>
                <div class="form-actions" style="margin-top:16px">
                    <button type="button" class="btn btn-secondary" onclick="App.closeModal()">取消</button>
                    <button type="submit" class="btn btn-primary">💾 保存</button>
                </div>
            </form>
        `;
        
        this._dcMode = mode;
        this._dcExerciseId = id;
        this.openModal(title, body);
        
        document.getElementById('default-config-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveDefaultConfig();
        });
    },
    
    dcSetMode(mode) {
        this._dcMode = mode;
        document.querySelectorAll('#default-config-form .mode-btn').forEach(b => b.classList.remove('active'));
        document.querySelector(`#default-config-form .mode-btn:nth-child(${mode === 'reps' ? '1' : '2'})`)?.classList.add('active');
        document.getElementById('dc-value-label').textContent = mode === 'time' ? '默认时间(秒)' : '默认次数';
        const ex = this.exercises.find(e => e.id === this._dcExerciseId);
        document.getElementById('dc-value').value = mode === 'time' ? (ex?.defaultTime || 30) : (ex?.defaultReps || 12);
    },
    
    saveDefaultConfig() {
        const id = this._dcExerciseId;
        const idx = this.exercises.findIndex(e => e.id === id);
        if (idx < 0) return;
        
        const sets = parseInt(document.getElementById('dc-sets')?.value) || 4;
        const rest = parseInt(document.getElementById('dc-rest')?.value) || 60;
        const mode = this._dcMode || 'reps';
        const reps = parseInt(document.getElementById('dc-value')?.value) || 12;
        const time = parseInt(document.getElementById('dc-value')?.value) || 30;
        
        this.exercises[idx].defaultSets = sets;
        this.exercises[idx].defaultMode = mode;
        this.exercises[idx].defaultReps = reps;
        this.exercises[idx].defaultTime = time;
        this.exercises[idx].defaultRest = rest;
        
        this.saveExercises();
        this.closeModal();
        this.renderExerciseList();
    },
    
    filterExercises() {
        const activeTab = document.querySelector('.type-tab.active');
        const filterType = activeTab?.dataset.type || 'all';
        this.renderExerciseList(filterType);
    },
    
    addExercise() {
        this.showExerciseForm(null);
    },
    
    editExercise(id) {
        const exercise = this.exercises.find(ex => ex.id === id);
        if (exercise) {
            this.showExerciseForm(exercise);
        }
    },
    
    showExerciseForm(exercise) {
        const isEdit = !!exercise;
        const title = isEdit ? '编辑动作' : '新增动作';
        
        const types = this.getExerciseTypes();
        const typeOptions = types.map(t => `<option value="${t}" ${exercise?.type === t ? 'selected' : ''}>${t}</option>`).join('');
        
        const body = `
            <form id="exercise-form">
                <div class="form-group">
                    <label class="form-label">动作名称 *</label>
                    <input type="text" class="input" id="form-name" value="${exercise?.name || ''}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">练习类型</label>
                    <select class="select" id="form-type">
                        <option value="">选择类型</option>
                        ${typeOptions}
                        <option value="__new__">+ 新建类型</option>
                    </select>
                    <input type="text" class="input" id="form-type-new" style="display:none; margin-top:8px;" placeholder="输入新类型名称">
                </div>
                <div class="form-group">
                    <label class="form-label">推荐器械</label>
                    <input type="text" class="input" id="form-equipment" value="${exercise?.equipment || ''}">
                </div>
                <div class="form-group">
                    <label class="form-label">做法</label>
                    <textarea class="textarea" id="form-description">${exercise?.description || ''}</textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">初阶组数</label>
                    <input type="text" class="input" id="form-beginner" value="${exercise?.beginnerSets || ''}">
                </div>
                <div class="form-group">
                    <label class="form-label">进阶组数</label>
                    <input type="text" class="input" id="form-advanced" value="${exercise?.advancedSets || ''}">
                </div>
                <div class="form-group">
                    <label class="form-label">进阶动作</label>
                    <input type="text" class="input" id="form-progression" value="${exercise?.progression || ''}">
                </div>
                <div class="form-group">
                    <label class="form-label">备注</label>
                    <textarea class="textarea" id="form-notes">${exercise?.notes || ''}</textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="App.closeModal()">取消</button>
                    <button type="submit" class="btn btn-primary">保存</button>
                </div>
            </form>
        `;
        
        this.openModal(title, body);
        
        // Handle type selection
        const typeSelect = document.getElementById('form-type');
        const typeNew = document.getElementById('form-type-new');
        typeSelect?.addEventListener('change', () => {
            typeNew.style.display = typeSelect.value === '__new__' ? 'block' : 'none';
        });
        
        // Handle form submission
        document.getElementById('exercise-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveExerciseForm(exercise);
        });
    },
    
    saveExerciseForm(exercise) {
        const name = document.getElementById('form-name')?.value?.trim();
        if (!name) {
            alert('请输入动作名称');
            return;
        }
        
        let type = document.getElementById('form-type')?.value;
        if (type === '__new__') {
            type = document.getElementById('form-type-new')?.value?.trim();
        }
        
        const data = {
            id: exercise?.id || `ex_${Date.now()}`,
            name: name,
            type: type || '',
            equipment: document.getElementById('form-equipment')?.value?.trim() || '',
            description: document.getElementById('form-description')?.value?.trim() || '',
            beginnerSets: document.getElementById('form-beginner')?.value?.trim() || '',
            advancedSets: document.getElementById('form-advanced')?.value?.trim() || '',
            progression: document.getElementById('form-progression')?.value?.trim() || '',
            notes: document.getElementById('form-notes')?.value?.trim() || '',
            defaultSets: exercise?.defaultSets || 3,
            defaultMode: exercise?.defaultMode || 'reps',
            defaultReps: exercise?.defaultReps || 12,
            defaultTime: exercise?.defaultTime || 30,
            defaultRest: exercise?.defaultRest || 60,
        };
        
        if (exercise) {
            const index = this.exercises.findIndex(ex => ex.id === exercise.id);
            if (index >= 0) {
                this.exercises[index] = data;
            }
        } else {
            this.exercises.push(data);
        }
        
        this.saveExercises();
        this.closeModal();
        this.renderExerciseList();
        this.renderTypeTabs();
    },
    
    deleteExercise(id) {
        if (confirm('确定要删除这个动作吗？')) {
            this.exercises = this.exercises.filter(ex => ex.id !== id);
            this.saveExercises();
            this.renderExerciseList();
        }
    },
    
    importCSV() {
        document.getElementById('csv-import')?.click();
    },
    
    handleCSVImport(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target.result;
                const lines = text.split('\n');
                const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
                
                const newExercises = [];
                for (let i = 1; i < lines.length; i++) {
                    if (!lines[i].trim()) continue;
                    
                    const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
                    const row = {};
                    headers.forEach((h, idx) => {
                        row[h] = values[idx] || '';
                    });
                    
                    newExercises.push({
                        id: `ex_${Date.now()}_${i}`,
                        type: row['练习类型'] || '',
                        equipment: row['推荐器械'] || '',
                        name: row['动作名称'] || '',
                        description: row['做法'] || '',
                        beginnerSets: row['初阶组数'] || '',
                        advancedSets: row['进阶组数'] || '',
                        progression: row['进阶动作'] || '',
                        notes: row['备注'] || '',
                        defaultSets: 3,
                        defaultMode: 'reps',
                        defaultReps: 12,
                        defaultTime: 30,
                        defaultRest: 60,
                    });
                }
                
                this.exercises = [...this.exercises, ...newExercises];
                this.saveExercises();
                this.renderExerciseList();
                this.renderTypeTabs();
                alert(`成功导入 ${newExercises.length} 个动作`);
            } catch (err) {
                alert('导入失败：文件格式不正确');
                console.error(err);
            }
        };
        reader.readAsText(file, 'UTF-8');
        event.target.value = '';
    },
    
    exportCSV() {
        if (this.exercises.length === 0) {
            alert('没有可导出的动作');
            return;
        }
        
        const headers = ['练习类型', '推荐器械', '动作名称', '做法', '初阶组数', '进阶组数', '进阶动作', '备注'];
        const rows = this.exercises.map(ex => [
            ex.type || '',
            ex.equipment || '',
            ex.name || '',
            (ex.description || '').replace(/,/g, '，'),
            ex.beginnerSets || '',
            ex.advancedSets || '',
            ex.progression || '',
            (ex.notes || '').replace(/,/g, '，'),
        ].map(v => `"${v}"`).join(','));
        
        const csv = [headers.join(','), ...rows].join('\n');
        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `健身动作_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    },
    
    // ===== Training Configuration =====
    initTrainingPage() {
        document.getElementById('training-config').style.display = 'block';
        document.getElementById('training-execution').style.display = 'none';
        document.getElementById('training-summary').style.display = 'none';
        this.trainingNextStep(1);
    },
    
    startTraining() {
        this.navigate('training');
        this.initTrainingPage();
    },
    
    trainingNextStep(step) {
        // Update step indicators
        document.querySelectorAll('.step').forEach(s => {
            const sNum = parseInt(s.dataset.step);
            s.classList.toggle('active', sNum <= step);
        });
        
        // Show/hide config steps
        document.querySelectorAll('.config-step').forEach(s => {
            s.classList.toggle('active', s.id === `config-step-${step}`);
        });
        
        // Render step content
        if (step === 1) {
            this.renderTypeSelector();
        } else if (step === 2) {
            this.renderExerciseSelector();
        } else if (step === 3) {
            this.renderExerciseConfig();
        }
    },
    
    renderTypeSelector() {
        const types = this.getExerciseTypes();
        const container = document.getElementById('type-selector');
        if (!container) return;
        
        const typeEmoji = {
            '颈部': '🧘',
            '腰腹': '💪',
            '手臂': '🏋️',
            '肩背': '🔥',
            '臀腿': '🦵',
            '胸': '💪',
            '松解': '🧘',
            '有氧': '🏃',
        };
        
        container.innerHTML = types.map(type => {
            const count = this.exercises.filter(ex => ex.type === type).length;
            const emoji = typeEmoji[type] || '💪';
            const selected = this.selectedTypes.includes(type);
            return `
                <div class="type-card ${selected ? 'selected' : ''}" data-type="${type}" onclick="App.toggleType('${type}')">
                    <div class="type-card-emoji">${emoji}</div>
                    <div class="type-card-name">${type}</div>
                    <div class="type-card-count">${count} 个动作</div>
                </div>
            `;
        }).join('');
    },
    
    toggleType(type) {
        const idx = this.selectedTypes.indexOf(type);
        if (idx >= 0) {
            this.selectedTypes.splice(idx, 1);
        } else {
            this.selectedTypes.push(type);
        }
        this.renderTypeSelector();
    },
    
    renderExerciseSelector() {
        const container = document.getElementById('exercise-selector');
        if (!container) return;
        
        let filtered = this.exercises;
        if (this.selectedTypes.length > 0) {
            filtered = filtered.filter(ex => this.selectedTypes.includes(ex.type));
        }
        
        if (filtered.length === 0) {
            container.innerHTML = '<p class="empty-text">请先选择训练类型</p>';
            return;
        }
        
        container.innerHTML = filtered.map(ex => {
            const selected = this.selectedExercises.includes(ex.id);
            return `
                <div class="exercise-item ${selected ? 'selected' : ''}" data-id="${ex.id}" onclick="App.toggleExercise('${ex.id}')">
                    <div class="exercise-checkbox">
                        ${selected ? '<span class="exercise-checkbox-icon">✓</span>' : ''}
                    </div>
                    <div class="exercise-info">
                        <div class="exercise-name">${ex.name}</div>
                        <div class="exercise-meta">${ex.type} ${ex.equipment ? '· ' + ex.equipment : ''}</div>
                    </div>
                </div>
            `;
        }).join('');
    },
    
    toggleExercise(id) {
        const idx = this.selectedExercises.indexOf(id);
        if (idx >= 0) {
            this.selectedExercises.splice(idx, 1);
            delete this.exerciseConfigs[id];
        } else {
            this.selectedExercises.push(id);
            const ex = this.exercises.find(e => e.id === id);
            if (ex) {
                this.exerciseConfigs[id] = {
                    sets: ex.defaultSets || 3,
                    mode: ex.defaultMode || 'reps',
                    reps: ex.defaultReps || 12,
                    time: ex.defaultTime || 30,
                    rest: ex.defaultRest || 60,
                };
            }
        }
        this.renderExerciseSelector();
    },
    
    renderExerciseConfig() {
        const container = document.getElementById('exercise-config');
        if (!container) return;
        
        if (this.selectedExercises.length === 0) {
            container.innerHTML = '<p class="empty-text">请先选择训练动作</p>';
            return;
        }
        
        container.innerHTML = this.selectedExercises.map(id => {
            const ex = this.exercises.find(e => e.id === id);
            const config = this.exerciseConfigs[id] || {};
            if (!ex) return '';
            
            return `
                <div class="config-card" data-id="${id}">
                    <div class="config-card-header">
                        <div>
                            <div class="config-card-title">${ex.name}</div>
                            <div class="config-card-subtitle">${ex.type} ${ex.equipment ? '· ' + ex.equipment : ''}</div>
                        </div>
                    </div>
                    <div class="config-row">
                        <div class="config-group">
                            <label class="config-label">组数</label>
                            <input type="number" class="config-input" data-field="sets" value="${config.sets || 4}" min="1" max="10" onchange="App.updateConfig('${id}', 'sets', this.value)">
                        </div>
                        <div class="config-group">
                            <label class="config-label">组间休息(秒)</label>
                            <input type="number" class="config-input" data-field="rest" value="${config.rest || 60}" min="10" max="300" step="10" onchange="App.updateConfig('${id}', 'rest', this.value)">
                        </div>
                    </div>
                    <div class="config-row">
                        <div class="config-group">
                            <label class="config-label">训练模式</label>
                            <div class="mode-toggle">
                                <button class="mode-btn ${config.mode === 'reps' ? 'active' : ''}" onclick="App.setMode('${id}', 'reps')">次数</button>
                                <button class="mode-btn ${config.mode === 'time' ? 'active' : ''}" onclick="App.setMode('${id}', 'time')">时间</button>
                            </div>
                        </div>
                        <div class="config-group">
                            <label class="config-label">${config.mode === 'time' ? '每组时间(秒)' : '每组次数'}</label>
                            <input type="number" class="config-input" data-field="${config.mode === 'time' ? 'time' : 'reps'}" value="${config.mode === 'time' ? (config.time || 30) : (config.reps || 12)}" min="1" max="300" onchange="App.updateConfig('${id}', '${config.mode === 'time' ? 'time' : 'reps'}', this.value)">
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },
    
    updateConfig(id, field, value) {
        if (!this.exerciseConfigs[id]) {
            this.exerciseConfigs[id] = {};
        }
        this.exerciseConfigs[id][field] = parseInt(value) || 0;
    },
    
    setMode(id, mode) {
        if (!this.exerciseConfigs[id]) {
            this.exerciseConfigs[id] = {};
        }
        this.exerciseConfigs[id].mode = mode;
        this.renderExerciseConfig();
    },
    
    // ===== Training Execution =====
    startWorkout() {
        if (this.selectedExercises.length === 0) {
            alert('请先选择训练动作');
            return;
        }
        
        // Initialize audio
        if (!this.audioInitialized) {
            Audio.init();
            this.audioInitialized = true;
        }
        
        // Hide config, show execution
        document.getElementById('training-config').style.display = 'none';
        document.getElementById('training-execution').style.display = 'flex';
        
        // Reset state
        this.currentExerciseIndex = -1;
        this.currentSetIndex = 0;
        this.trainingStartTime = Date.now();
        
        // Render exercise queue
        this.renderExerciseQueue();
        
        // Show waiting state
        document.getElementById('training-current').innerHTML = '<div class="training-waiting"><p>👆 从上方列表选择要训练的动作</p></div>';
    },
    
    renderExerciseQueue() {
        const container = document.getElementById('training-exercise-list');
        if (!container) return;
        
        container.innerHTML = this.selectedExercises.map((id, idx) => {
            const ex = this.exercises.find(e => e.id === id);
            const config = this.exerciseConfigs[id] || {};
            const progress = this.exerciseProgress[id] || { currentSet: 0, completed: false };
            const isActive = idx === this.currentExerciseIndex;
            const isCompleted = progress.completed;
            
            let statusText = '';
            if (isCompleted) {
                statusText = '✓';
            } else if (progress.currentSet > 0) {
                statusText = `${progress.currentSet}/${config.sets || 4}`;
            } else {
                statusText = idx + 1;
            }
            
            return `
                <div class="queue-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" data-idx="${idx}" onclick="App.startExercise(${idx})">
                    <div class="queue-item-status">${statusText}</div>
                    <div class="queue-item-name">${ex?.name || '未命名'}</div>
                </div>
            `;
        }).join('');
    },
    
    startExercise(idx) {
        // Save current exercise progress before switching
        if (this.currentExerciseIndex >= 0) {
            const currentId = this.selectedExercises[this.currentExerciseIndex];
            // Only save if not already completed
            const existingProgress = this.exerciseProgress[currentId];
            if (!existingProgress || !existingProgress.completed) {
                this.exerciseProgress[currentId] = {
                    currentSet: this.currentSetIndex,
                    completed: false,
                };
            }
        }
        
        // Stop any running timer
        this.stopTimer();
        
        const targetId = this.selectedExercises[idx];
        const progress = this.exerciseProgress[targetId];
        
        // Skip if already completed
        if (progress && progress.completed) {
            return;
        }
        
        this.currentExerciseIndex = idx;
        this.currentSetIndex = (progress && !progress.completed) ? progress.currentSet : 0;
        
        this.renderExerciseQueue();
        this.renderCurrentSet();
    },
    
    renderCurrentSet() {
        const container = document.getElementById('training-current');
        const exId = this.selectedExercises[this.currentExerciseIndex];
        const ex = this.exercises.find(e => e.id === exId);
        const config = this.exerciseConfigs[exId] || {};
        
        if (!ex) return;
        
        const currentSet = this.currentSetIndex + 1;
        const totalSets = config.sets || 4;
        
        let html = `
            <div class="current-exercise">
                <div class="current-name">${ex.name}</div>
                <div class="current-meta">${ex.type} ${ex.equipment ? '· ' + ex.equipment : ''}</div>
                <div class="current-set-info">第 <span class="current-set-num">${currentSet}</span> / ${totalSets} 组</div>
        `;
        
        if (config.mode === 'time') {
            html += `
                <div class="timer-display">
                    <div class="timer-circle" id="timer-circle">
                        <div class="timer-value" id="timer-value">${config.time || 30}</div>
                        <div class="timer-label">秒</div>
                    </div>
                    <button class="edit-value-btn" onclick="App.editCurrentValue('time')" title="修改时间">✏️</button>
                </div>
                <div class="current-actions">
                    <button class="btn btn-primary btn-large" id="timer-btn" onclick="App.startSetTimer()">开始计时</button>
                </div>
            `;
        } else {
            html += `
                <div class="reps-display">
                    <div class="reps-value">${config.reps || 12}</div>
                    <div class="reps-label">次</div>
                    <button class="edit-value-btn" onclick="App.editCurrentValue('reps')" title="修改次数">✏️</button>
                </div>
                <div class="current-actions">
                    <button class="btn btn-success btn-large" onclick="App.completeSet()">✓ 完成这组</button>
                </div>
            `;
        }
        
        if (ex.description) {
            html += `
                <div class="current-description">
                    <div class="current-description-title">💡 动作要领</div>
                    <div class="current-description-text">${ex.description}</div>
                </div>
            `;
        }
        
        html += '</div>';
        container.innerHTML = html;
    },
    
    // ===== Feature: Edit reps/time during training =====
    editCurrentValue(field) {
        const exId = this.selectedExercises[this.currentExerciseIndex];
        const config = this.exerciseConfigs[exId] || {};
        const isTime = field === 'time';
        const currentVal = isTime ? (config.time || 30) : (config.reps || 12);
        const label = isTime ? '每组时间(秒)' : '每组次数';
        
        const title = `修改${isTime ? '时间' : '次数'}`;
        const body = `
            <form id="edit-value-form">
                <div class="form-group">
                    <label class="form-label">${label}</label>
                    <input type="number" class="input" id="ev-value" value="${currentVal}" min="1" max="300" autofocus>
                </div>
                <p style="color:#aaa;font-size:13px;margin:8px 0">修改后将应用于当前及后续所有组</p>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="App.closeModal()">取消</button>
                    <button type="submit" class="btn btn-primary">确认修改</button>
                </div>
            </form>
        `;
        
        this._evField = field;
        this._evExId = exId;
        this.openModal(title, body);
        
        document.getElementById('edit-value-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const newVal = parseInt(document.getElementById('ev-value')?.value);
            if (!newVal || newVal < 1) return;
            
            // Update config for current and future sets
            if (!this.exerciseConfigs[this._evExId]) {
                this.exerciseConfigs[this._evExId] = {};
            }
            if (this._evField === 'time') {
                this.exerciseConfigs[this._evExId].time = newVal;
            } else {
                this.exerciseConfigs[this._evExId].reps = newVal;
            }
            
            this.closeModal();
            this.renderCurrentSet(); // Re-render with new value
        });
    },
    
    startSetTimer() {
        const exId = this.selectedExercises[this.currentExerciseIndex];
        const config = this.exerciseConfigs[exId] || {};
        const seconds = config.time || 30;
        
        this.timerRemaining = seconds;
        const circle = document.getElementById('timer-circle');
        const valueEl = document.getElementById('timer-value');
        const btn = document.getElementById('timer-btn');
        
        circle?.classList.add('running');
        btn.textContent = '计时中...';
        btn.disabled = true;
        
        this.timerInterval = setInterval(() => {
            this.timerRemaining--;
            
            if (valueEl) {
                valueEl.textContent = this.timerRemaining;
            }
            
            // Countdown beeps
            if (this.timerRemaining <= 3 && this.timerRemaining > 0) {
                Audio.countdownBeep();
                Audio.vibrate(50);
            }
            
            if (this.timerRemaining <= 0) {
                this.stopTimer();
                Audio.goBeep();
                Audio.vibrate([100, 50, 100]);
                this.completeSet();
            }
        }, 1000);
    },
    
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },
    
    completeSet() {
        const exId = this.selectedExercises[this.currentExerciseIndex];
        const config = this.exerciseConfigs[exId] || {};
        const totalSets = config.sets || 4;
        
        // 【关键修复】如果已经完成所有组，不再响应
        if (this.currentSetIndex >= totalSets) {
            return;
        }
        
        this.currentSetIndex++;
        
        if (this.currentSetIndex >= totalSets) {
            // This exercise complete - mark it
            this.exerciseProgress[exId] = {
                currentSet: totalSets,
                completed: true,
            };
            
            this.renderExerciseQueue();
            
            // Check if ALL exercises are done
            if (this.checkAllComplete()) {
                this.showSummary();
            } else {
                // Show message, let user pick next exercise
                this.showRest(config.rest || 60, true);
            }
        } else {
            // Save progress and show rest before next set
            this.exerciseProgress[exId] = {
                currentSet: this.currentSetIndex,
                completed: false,
            };
            this.showRest(config.rest || 60, false);
        }
    },
    
    checkAllComplete() {
        return this.selectedExercises.every(id => {
            const p = this.exerciseProgress[id];
            return p && p.completed;
        });
    },
    
    showRest(seconds, isAfterExercise) {
        this.restAfterExercise = isAfterExercise;
        const overlay = document.createElement('div');
        overlay.className = 'rest-overlay';
        overlay.id = 'rest-overlay';
        overlay.innerHTML = `
            <div class="rest-title">${isAfterExercise ? '训练完成，休息一下' : '组间休息'}</div>
            <div class="rest-timer">
                <div class="rest-value" id="rest-value">${seconds}</div>
                <div class="rest-label">秒</div>
            </div>
            <button class="btn btn-secondary" onclick="App.skipRest()">跳过休息</button>
        `;
        document.body.appendChild(overlay);
        
        this.timerRemaining = seconds;
        
        this.timerInterval = setInterval(() => {
            this.timerRemaining--;
            
            const valueEl = document.getElementById('rest-value');
            if (valueEl) {
                valueEl.textContent = this.timerRemaining;
            }
            
            // Countdown beeps
            if (this.timerRemaining <= 3 && this.timerRemaining > 0) {
                Audio.countdownBeep();
                Audio.vibrate(50);
            }
            
            if (this.timerRemaining <= 0) {
                this.skipRest();
            }
        }, 1000);
    },
    
    skipRest() {
        this.stopTimer();
        const overlay = document.getElementById('rest-overlay');
        if (overlay) {
            overlay.remove();
        }
        
        Audio.goBeep();
        Audio.vibrate([100, 50, 100]);
        
        if (this.checkAllComplete()) {
            // All exercises done
            this.showSummary();
        } else if (this.restAfterExercise) {
            // Rest after completing all sets of an exercise → pick next
            document.getElementById('training-current').innerHTML = '<div class="training-waiting"><p>✅ 当前动作已完成！</p><p style="margin-top:12px">👆 从上方列表选择下一个要训练的动作</p></div>';
        } else {
            // Rest between sets → continue next set of current exercise
            this.renderCurrentSet();
        }
    },
    
    showSummary() {
        // Force remove any rest overlay
        const restOverlay = document.getElementById('rest-overlay');
        if (restOverlay) restOverlay.remove();
        this.stopTimer();
        
        document.getElementById('training-execution').style.display = 'none';
        document.getElementById('training-summary').style.display = 'block';
        
        const duration = Math.floor((Date.now() - this.trainingStartTime) / 1000);
        const mins = Math.floor(duration / 60);
        const secs = duration % 60;
        
        document.getElementById('summary-time').textContent = `训练时长：${mins}分${secs}秒`;
        
        // Render exercise summary
        const container = document.getElementById('summary-exercises');
        container.innerHTML = this.selectedExercises.map(id => {
            const ex = this.exercises.find(e => e.id === id);
            const config = this.exerciseConfigs[id] || {};
            return `
                <div class="summary-item">
                    <div class="summary-item-header">
                        <span class="summary-item-name">${ex?.name || '未命名'}</span>
                        <span class="summary-item-sets">${config.sets || 4}组 ${config.mode === 'time' ? (config.time || 30) + '秒' : (config.reps || 12) + '次'}</span>
                    </div>
                </div>
            `;
        }).join('');
    },
    
    saveTraining() {
        const notes = document.getElementById('feeling-notes')?.value || '';
        const duration = Math.floor((Date.now() - this.trainingStartTime) / 1000);
        
        const training = {
            id: `tr_${Date.now()}`,
            date: new Date().toISOString(),
            types: [...this.selectedTypes],
            exercises: this.selectedExercises.map(id => ({
                id: id,
                config: { ...this.exerciseConfigs[id] }
            })),
            duration: duration,
            notes: notes,
        };
        
        this.history.unshift(training);
        this.saveHistory();
        
        // Update stats
        this.updateStats();
        this.renderRecentTrainings();
        
        alert('训练记录已保存！');
        this.navigate('home');
    },
    
    // ===== Feature: Discard training (complete without saving) =====
    discardTraining() {
        if (confirm('确定不保存这次训练记录吗？')) {
            this.navigate('home');
        }
    },
    
    resetTrainingState() {
        this.selectedTypes = [];
        this.selectedExercises = [];
        this.exerciseConfigs = {};
        this.currentExerciseIndex = -1;
        this.currentSetIndex = 0;
        this.exerciseProgress = {};
        this.trainingStartTime = null;
        this.stopTimer();
        
        const overlay = document.getElementById('rest-overlay');
        if (overlay) overlay.remove();
    },
    
    // ===== History =====
    loadHistory() {
        const stored = localStorage.getItem('trainingHistory');
        if (stored) {
            try {
                this.history = JSON.parse(stored);
            } catch (e) {
                this.history = [];
            }
        }
    },
    
    saveHistory() {
        localStorage.setItem('trainingHistory', JSON.stringify(this.history));
    },
    
    renderHistory() {
        const container = document.getElementById('history-list');
        if (!container) return;
        
        if (this.history.length === 0) {
            container.innerHTML = '<p class="empty-text">还没有训练记录</p>';
            return;
        }
        
        container.innerHTML = this.history.map(tr => {
            const date = new Date(tr.date);
            const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
            const duration = `${Math.floor(tr.duration / 60)}分${tr.duration % 60}秒`;
            
            return `
                <div class="history-card">
                    <div class="history-card-header">
                        <span class="history-card-date">${dateStr} ${timeStr}</span>
                        <span class="history-card-time">${duration}</span>
                    </div>
                    <div class="history-card-types">
                        ${(tr.types || []).map(t => `<span class="history-type-badge">${t}</span>`).join('')}
                    </div>
                    ${tr.notes ? `<div class="history-card-feeling">"${tr.notes}"</div>` : ''}
                    <div class="history-card-actions">
                        <button class="btn btn-sm btn-secondary" onclick="App.deleteHistory('${tr.id}')">删除</button>
                    </div>
                </div>
            `;
        }).join('');
    },
    
    deleteHistory(id) {
        if (confirm('确定要删除这条训练记录吗？')) {
            this.history = this.history.filter(tr => tr.id !== id);
            this.saveHistory();
            this.renderHistory();
            this.updateStats();
            this.renderRecentTrainings();
        }
    },
    
    // ===== Stats =====
    updateStats() {
        const total = this.history.length;
        
        // This week
        const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        const thisWeek = this.history.filter(tr => new Date(tr.date).getTime() > weekAgo).length;
        
        // Streak
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        for (let i = 0; i < 365; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateStr = checkDate.toISOString().split('T')[0];
            
            const hasTraining = this.history.some(tr => {
                const trDate = new Date(tr.date).toISOString().split('T')[0];
                return trDate === dateStr;
            });
            
            if (hasTraining) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }
        
        document.getElementById('stat-total').textContent = total;
        document.getElementById('stat-week').textContent = thisWeek;
        document.getElementById('stat-streak').textContent = streak;
    },
    
    renderRecentTrainings() {
        const container = document.getElementById('recent-list');
        if (!container) return;
        
        const recent = this.history.slice(0, 5);
        
        if (recent.length === 0) {
            container.innerHTML = '<p class="empty-text">还没有训练记录，开始第一次训练吧！</p>';
            return;
        }
        
        container.innerHTML = recent.map(tr => {
            const date = new Date(tr.date);
            const dateStr = `${date.getMonth() + 1}月${date.getDate()}日`;
            const duration = `${Math.floor(tr.duration / 60)}分${tr.duration % 60}秒`;
            
            return `
                <div class="history-card" style="padding: 12px; margin-bottom: 8px;">
                    <div class="history-card-header">
                        <span class="history-card-date">${dateStr}</span>
                        <span class="history-card-time">${duration}</span>
                    </div>
                    <div class="history-card-types">
                        ${(tr.types || []).slice(0, 3).map(t => `<span class="history-type-badge">${t}</span>`).join('')}
                    </div>
                </div>
            `;
        }).join('');
    },
    
    // ===== Modal =====
    openModal(title, body) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = body;
        document.getElementById('modal-overlay').classList.add('active');
    },
    
    closeModal(event) {
        if (event && event.target !== event.currentTarget) return;
        document.getElementById('modal-overlay').classList.remove('active');
    },
};

// Initialize
document.addEventListener('DOMContentLoaded', () => App.init());
