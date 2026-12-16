// 22 个 gym 动作（从网页版 data.js 提取，小程序用 JS 模块承载）
module.exports = [
  {
    "name": "史密斯机卧推（轻重量）",
    "target": "胸肌、三头肌、前三角肌",
    "sets": "3-4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "肩胛骨收紧，下背部自然弓起，杠铃下降至乳头位置",
    "progress": "能完成目标次数上限且RPE<=7，加2.5kg → 哑铃卧推",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先做肩绕环和弹力带外旋，激活肩袖",
      "eccentric": "下放慢一点，胸肌全程有张力",
      "common_error": "耸肩、塌腰、肘部外展过大"
    }
  },
  {
    "name": "哑铃卧推",
    "target": "胸肌、三头肌、前三角肌",
    "sets": "3-4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "哑铃下降至胸两侧，推起时哑铃向内靠拢，顶峰收缩",
    "progress": "活动范围更大，左右侧独立，纠正不平衡 → 杠铃卧推",
    "equipment": "哑铃/水瓶",
    "teach": {
      "warmup": "先做肩绕环和弹力带外旋，激活肩袖",
      "eccentric": "下放慢一点，胸肌全程有张力",
      "common_error": "耸肩、塌腰、肘部外展过大"
    }
  },
  {
    "name": "杠铃卧推",
    "target": "胸肌、三头肌、前三角肌",
    "sets": "4组",
    "reps": "6-10次",
    "rest": "90-120秒",
    "cue": "肩胛骨收紧，杠铃下降至乳头位置，推起时不锁死肘部",
    "progress": "增肌4组x6-10次，力量5组x3-5次，加2.5kg → 上斜卧推",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先做肩绕环和弹力带外旋，激活肩袖",
      "eccentric": "下放慢一点，胸肌全程有张力",
      "common_error": "耸肩、塌腰、肘部外展过大"
    }
  },
  {
    "name": "上斜卧推",
    "target": "上胸肌",
    "sets": "4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "凳子倾斜30-45度，杠铃下降至上胸位置",
    "progress": "4组x12次 → 双杠臂屈伸",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先做肩绕环和弹力带外旋，激活肩袖",
      "eccentric": "下放慢一点，胸肌全程有张力",
      "common_error": "耸肩、塌腰、肘部外展过大"
    }
  },
  {
    "name": "高位下拉",
    "target": "背阔肌",
    "sets": "3-4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "宽握，肩胛下沉，拉至上胸，控制还原",
    "progress": "引体的替代，逐步增加重量",
    "equipment": "徒手",
    "teach": {
      "warmup": "先空手做几次「手肘往裤兜拉」找发力感",
      "eccentric": "还原时别松劲，让背肌控制重量",
      "common_error": "用手臂硬拉、耸肩、身体后仰借力"
    }
  },
  {
    "name": "坐姿划船",
    "target": "中背",
    "sets": "3-4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "保持背部平直，拉向腹部，挤压肩胛骨",
    "progress": "增加重量",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先空手做几次「手肘往裤兜拉」找发力感",
      "eccentric": "还原时别松劲，让背肌控制重量",
      "common_error": "用手臂硬拉、耸肩、身体后仰借力"
    }
  },
  {
    "name": "杠铃划船",
    "target": "背阔肌、中背",
    "sets": "4组",
    "reps": "6-10次",
    "rest": "120秒",
    "cue": "俯身45度，杠铃贴腿拉向腹部，背部平直",
    "progress": "大重量复合动作，增加重量",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先空手做几次「手肘往裤兜拉」找发力感",
      "eccentric": "还原时别松劲，让背肌控制重量",
      "common_error": "用手臂硬拉、耸肩、身体后仰借力"
    }
  },
  {
    "name": "硬拉",
    "target": "全身后链",
    "sets": "5组",
    "reps": "3-5次",
    "rest": "2-3分钟",
    "cue": "杠铃贴腿，髋铰链模式，背部平直，拉起时髋膝同时伸展",
    "progress": "增加5kg，动作质量优先",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先空手做几次「手肘往裤兜拉」找发力感",
      "eccentric": "还原时别松劲，让背肌控制重量",
      "common_error": "用手臂硬拉、耸肩、身体后仰借力"
    }
  },
  {
    "name": "腿举机",
    "target": "股四头肌、臀肌",
    "sets": "3-4组",
    "reps": "10-15次",
    "rest": "90秒",
    "cue": "双脚与肩同宽，膝盖不内扣，下放至大腿与踏板平行",
    "progress": "增加重量 → 史密斯深蹲",
    "equipment": "固定器械",
    "teach": {
      "warmup": "先活动髋和膝，做几个徒手慢蹲",
      "eccentric": "下蹲/下放阶段慢一点，膝盖对准脚尖",
      "common_error": "膝盖内扣、身体前倾过多、半程"
    }
  },
  {
    "name": "杠铃后蹲（Back Squat）",
    "target": "股四头肌、臀肌、腘绳肌",
    "sets": "4组",
    "reps": "6-10次",
    "rest": "120秒",
    "cue": "杠铃放斜方肌上部，双脚与肩同宽，下蹲至大腿平行，核心收紧",
    "progress": "增肌4组x6-10次，力量5组x3-5次，加2.5-5kg",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先活动髋和膝，做几个徒手慢蹲",
      "eccentric": "下蹲/下放阶段慢一点，膝盖对准脚尖",
      "common_error": "膝盖内扣、身体前倾过多、半程"
    }
  },
  {
    "name": "罗马尼亚硬拉",
    "target": "腘绳肌、臀肌",
    "sets": "4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "髋铰链模式，杠铃贴腿下放至腘绳肌拉伸感，背部平直",
    "progress": "增加重量",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先活动髋和膝，做几个徒手慢蹲",
      "eccentric": "下蹲/下放阶段慢一点，膝盖对准脚尖",
      "common_error": "膝盖内扣、身体前倾过多、半程"
    }
  },
  {
    "name": "腿弯举",
    "target": "腘绳肌",
    "sets": "3组",
    "reps": "10-15次",
    "rest": "60秒",
    "cue": "俯卧，脚踝勾住滚垫，弯曲膝盖至90度，控制还原",
    "progress": "增加重量",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先活动髋和膝，做几个徒手慢蹲",
      "eccentric": "下蹲/下放阶段慢一点，膝盖对准脚尖",
      "common_error": "膝盖内扣、身体前倾过多、半程"
    }
  },
  {
    "name": "坐姿哑铃推举",
    "target": "三角肌（前中束）",
    "sets": "3-4组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "坐姿，背部贴靠背，哑铃从肩侧推起，不锁死肘部",
    "progress": "4组x12次，核心稳定不晃动 → 站姿推举",
    "equipment": "哑铃/水瓶",
    "teach": {
      "warmup": "先做肩绕环和小重量侧平举",
      "eccentric": "下放时控制住，别让重量砸下来",
      "common_error": "耸肩借力、摆动身体、动作太快"
    }
  },
  {
    "name": "站姿杠铃推举",
    "target": "三角肌（前中束）、核心",
    "sets": "4组",
    "reps": "6-10次",
    "rest": "120秒",
    "cue": "站姿，核心收紧，不借力蹬腿，推至头顶上方",
    "progress": "增加重量，注意腰椎不过度前凸",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先做肩绕环和小重量侧平举",
      "eccentric": "下放时控制住，别让重量砸下来",
      "common_error": "耸肩借力、摆动身体、动作太快"
    }
  },
  {
    "name": "侧平举",
    "target": "三角肌中束",
    "sets": "3-4组",
    "reps": "12-15次",
    "rest": "60秒",
    "cue": "站姿，哑铃从体侧抬起至与肩平，肘微屈，控制还原",
    "progress": "增加重量",
    "equipment": "徒手",
    "teach": {
      "warmup": "先做肩绕环和小重量侧平举",
      "eccentric": "下放时控制住，别让重量砸下来",
      "common_error": "耸肩借力、摆动身体、动作太快"
    }
  },
  {
    "name": "面拉（Face Pull）",
    "target": "后三角肌、肩袖",
    "sets": "3组",
    "reps": "15-20次",
    "rest": "60秒",
    "cue": "绳索拉至面部，外旋，肩胛后缩",
    "progress": "改善圆肩的黄金动作",
    "equipment": "绳索",
    "teach": {
      "warmup": "先做肩绕环和小重量侧平举",
      "eccentric": "下放时控制住，别让重量砸下来",
      "common_error": "耸肩借力、摆动身体、动作太快"
    }
  },
  {
    "name": "悬垂举腿",
    "target": "下腹、核心",
    "sets": "3组",
    "reps": "8-12次",
    "rest": "90秒",
    "cue": "单杠悬垂，双腿伸直（或屈膝）举至水平，控制下降，不摆动",
    "progress": "增加次数或负重",
    "equipment": "单杠",
    "teach": {
      "warmup": "先做几次腹式呼吸，让腰部贴地",
      "eccentric": "还原时慢慢放，别让腰离开地面",
      "common_error": "塌腰、憋气、追求次数不管姿态"
    }
  },
  {
    "name": "绳索卷腹",
    "target": "腹直肌",
    "sets": "3组",
    "reps": "12-15次",
    "rest": "60秒",
    "cue": "跪姿，绳索在头后，卷腹向下，顶峰收缩",
    "progress": "增加重量",
    "equipment": "绳索",
    "teach": {
      "warmup": "先做几次腹式呼吸，让腰部贴地",
      "eccentric": "还原时慢慢放，别让腰离开地面",
      "common_error": "塌腰、憋气、追求次数不管姿态"
    }
  },
  {
    "name": "Pallof Press",
    "target": "抗旋转核心",
    "sets": "3组",
    "reps": "10次/侧",
    "rest": "60秒",
    "cue": "绳索从侧面拉，双手向前推，身体不旋转",
    "progress": "增加重量",
    "equipment": "绳索",
    "teach": {
      "warmup": "先做几次腹式呼吸，让腰部贴地",
      "eccentric": "还原时慢慢放，别让腰离开地面",
      "common_error": "塌腰、憋气、追求次数不管姿态"
    }
  },
  {
    "name": "椭圆机",
    "target": "心肺、低冲击",
    "sets": "1组",
    "reps": "30-45分钟",
    "rest": "-",
    "cue": "阻力中等，心率120-150bpm",
    "progress": "增加阻力或时间",
    "equipment": "固定器械",
    "teach": {
      "warmup": "先从快走或低强度开始热身 5 分钟",
      "common_error": "一上来就冲强度、呼吸乱、忽视疲劳信号"
    }
  },
  {
    "name": "划船机",
    "target": "心肺、全身耐力",
    "sets": "1组",
    "reps": "20-30分钟",
    "rest": "-",
    "cue": "腿-核心-手臂顺序发力，控制节奏",
    "progress": "增加距离或强度",
    "equipment": "杠铃/哑铃",
    "teach": {
      "warmup": "先从快走或低强度开始热身 5 分钟",
      "common_error": "一上来就冲强度、呼吸乱、忽视疲劳信号"
    }
  },
  {
    "name": "楼梯机",
    "target": "心肺、下肢耐力",
    "sets": "1组",
    "reps": "20-30分钟",
    "rest": "-",
    "cue": "全脚掌踩踏，不扶扶手",
    "progress": "增加速度或时间",
    "equipment": "固定器械",
    "teach": {
      "warmup": "先从快走或低强度开始热身 5 分钟",
      "common_error": "一上来就冲强度、呼吸乱、忽视疲劳信号"
    }
  }
];
