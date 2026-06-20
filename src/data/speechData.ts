import type { SpeechItem, AgeGroup, FirstVisit, CryingLevel, TreatmentType } from '@/types'

export const ageGroupOptions = [
  { value: '3-5', label: '3-5岁 👶', desc: '低龄幼儿，需要更多安抚' },
  { value: '6-8', label: '6-8岁 🧒', desc: '学龄初期，开始换牙' },
  { value: '9-12', label: '9-12岁 👧', desc: '学龄期，配合度较好' }
]

export const firstVisitOptions = [
  { value: 'yes', label: '第一次来 🌟', desc: '需要更多环境介绍' },
  { value: 'no', label: '来过啦 😊', desc: '可以直接进入治疗' }
]

export const cryingLevelOptions = [
  { value: 'calm', label: '很淡定 😌', desc: '情绪稳定，配合度高' },
  { value: 'nervous', label: '有点紧张 😟', desc: '需要适当安抚' },
  { value: 'crying', label: '在哭闹 😭', desc: '需要重点安抚' }
]

export const treatmentTypeOptions = [
  { value: 'fluoride', label: '涂氟 🦷', desc: '牙齿涂氟保护' },
  { value: 'sealant', label: '窝沟封闭 🔒', desc: '窝沟封闭防蛀' },
  { value: 'extraction', label: '拔乳牙 🦴', desc: '松动乳牙拔除' },
  { value: 'filling', label: '补牙 🔧', desc: '龋齿充填治疗' }
]

const baseSpeechItems: SpeechItem[] = [
  {
    key: 'chair',
    title: '牙椅',
    realName: '牙科治疗椅',
    funName: '升降小飞船 🚀',
    description: '看，这是我们的升降小飞船！等下我们要坐上去飞到云朵上检查牙齿哦~'
  },
  {
    key: 'light',
    title: '手术灯',
    realName: '口腔检查灯',
    funName: '小太阳灯 ☀️',
    description: '这个是小太阳灯，等下它会照亮你的小嘴巴，让医生阿姨看看牙齿上有没有小虫子~'
  },
  {
    key: 'suction',
    title: '吸唾器',
    realName: '吸唾管',
    funName: '小吸尘器 🧹',
    description: '这个是小吸尘器，它会把嘴巴里的小口水都吸走，这样你就不会呛到啦~'
  },
  {
    key: 'drill',
    title: '手机',
    realName: '牙科手机',
    funName: '小蜜蜂钻 🐝',
    description: '听，这是小蜜蜂的声音！它会嗡嗡嗡地把牙齿上的小虫子窝清理干净哦~'
  },
  {
    key: 'mirror',
    title: '口镜',
    realName: '口腔镜',
    funName: '小镜子 🪞',
    description: '这是我们的小镜子，让我们一起看看你的牙齿宝宝长得漂不漂亮~'
  },
  {
    key: 'probe',
    title: '探针',
    realName: '牙科探针',
    funName: '小钩子 🪝',
    description: '这是小钩子，它会轻轻地检查每颗牙齿，看看有没有小虫子在里面躲猫猫~'
  },
  {
    key: 'cotton',
    title: '棉球',
    realName: '医用棉球',
    funName: '小棉花云朵 ☁️',
    description: '这是小棉花云朵，软软的，等下会帮我们把牙齿擦得干干净净~'
  },
  {
    key: 'fluorideGel',
    title: '氟保护漆',
    realName: '氟保护剂',
    funName: '彩虹糖糖浆 🍬',
    description: '这是彩虹糖糖浆，香香甜甜的，涂在牙齿上可以给牙齿穿上一件保护衣哦~'
  },
  {
    key: 'sealantMaterial',
    title: '窝沟封闭剂',
    realName: '窝沟封闭树脂',
    funName: '牙齿保护膜 🌈',
    description: '这是牙齿的保护膜，我们把它涂在大牙的小坑坑里，小虫子就钻不进去啦~'
  },
  {
    key: 'forceps',
    title: '拔牙钳',
    realName: '拔牙钳',
    funName: '牙齿小电梯 🛗',
    description: '这是牙齿小电梯，它会轻轻地把松动的牙齿宝宝接下来，让新牙齿有地方长~'
  },
  {
    key: 'anesthesia',
    title: '局部麻醉',
    realName: '局部麻醉剂',
    funName: '小草莓魔法水 🍓',
    description: '先涂点小草莓魔法水，等下牙齿宝宝就会乖乖睡觉，拔牙就不疼啦~'
  },
  {
    key: 'fillingMaterial',
    title: '补牙材料',
    realName: '复合树脂',
    funName: '牙齿彩泥 🎨',
    description: '这是牙齿彩泥，我们用它来把牙齿上的小黑洞补好，牙齿就又结实啦~'
  }
]

const greetingByAge: Record<AgeGroup, Record<CryingLevel, string>> = {
  '3-5': {
    calm: '宝贝你好呀！你长得真可爱~今天我们来给牙齿宝宝洗个澡好不好？',
    nervous: '宝贝别怕，阿姨这里有好多好玩的东西哦~你看这个小飞船，想不想坐上去玩？',
    crying: '宝贝不哭不哭~阿姨这里有小贴纸哦，你看是你最喜欢的佩奇！我们先擦擦眼泪好不好？'
  },
  '6-8': {
    calm: '你好呀小勇士！今天我们来检查一下牙齿宝宝有没有好好站岗~',
    nervous: '别紧张，我们今天只是来和牙齿宝宝打个招呼，不会疼的，阿姨保证！',
    crying: '男子汉/小美女不哭哦，你看旁边的小朋友都在看着你呢，我们要勇敢一点好不好？'
  },
  '9-12': {
    calm: '你好！今天是来做常规检查对吧？我们先看看牙齿的情况。',
    nervous: '别担心，我先给你介绍一下步骤，有任何不舒服你举手告诉我就好。',
    crying: '我知道你有点害怕，我们先深呼吸，我保证每一步都会提前告诉你，绝对不偷偷来。'
  }
}

const firstVisitSpeech: Record<FirstVisit, string> = {
  yes: '第一次来我们牙牙乐园对不对？等下阿姨带你参观一下，认识一下我们的小工具朋友们好不好？',
  no: '又见面啦！你还记得上次我们的小飞船吗？今天我们又要一起玩啦~'
}

const treatmentSpeech: Record<TreatmentType, Record<AgeGroup, string>> = {
  fluoride: {
    '3-5': '今天我们要给牙齿宝宝穿一件香香的保护衣，这样小虫子就不敢来咬牙齿啦~',
    '6-8': '今天我们要做涂氟，就像给牙齿涂上一层保护层，让牙齿变得更坚固。',
    '9-12': '今天做涂氟，可以有效预防蛀牙。过程很快，涂完半小时内不要吃东西喝水就好。'
  },
  sealant: {
    '3-5': '大牙上面有好多小坑坑，小虫子最喜欢躲在里面了。今天我们要把这些小坑坑填上，让小虫子无处可藏~',
    '6-8': '今天做窝沟封闭，把大牙的窝沟填上，这样刷牙就更容易刷干净，不容易蛀牙。',
    '9-12': '今天做窝沟封闭，这是预防磨牙蛀牙最有效的方法。过程不会疼，你只要张大嘴巴就好。'
  },
  extraction: {
    '3-5': '这颗牙齿宝宝已经松动了，新牙齿在下面等不及要出来啦。我们今天把它请下来好不好？牙仙子晚上会来收哦~',
    '6-8': '这颗乳牙已经完成它的任务了，新牙齿要长出来了。我们把它拔掉，给新牙齿腾位置。',
    '9-12': '这颗乳牙滞留了，需要拔掉让恒牙正常萌出。我会先打麻药，不会疼的，你放心。'
  },
  filling: {
    '3-5': '牙齿上有个小黑洞，是小虫子咬的对不对？今天我们把小黑洞补好，再给牙齿穿件新衣服~',
    '6-8': '牙齿上有蛀牙了，我们需要把蛀掉的部分清理干净，然后用材料补好，不然会越来越疼的。',
    '9-12': '这颗牙龋坏了，需要补牙。我会先把腐坏的部分去除，然后用树脂材料充填起来。如果疼的话随时告诉我。'
  }
}

export function generateSpeech(
  ageGroup: AgeGroup,
  firstVisit: FirstVisit,
  cryingLevel: CryingLevel,
  treatmentType: TreatmentType
): {
  greeting: string
  firstVisitTip: string
  treatmentIntro: string
  items: SpeechItem[]
} {
  const greeting = greetingByAge[ageGroup][cryingLevel]
  const firstVisitTip = firstVisitSpeech[firstVisit]
  const treatmentIntro = treatmentSpeech[treatmentType][ageGroup]

  let relevantItems: SpeechItem[] = []

  relevantItems.push(baseSpeechItems.find(i => i.key === 'chair')!)
  relevantItems.push(baseSpeechItems.find(i => i.key === 'light')!)

  if (cryingLevel === 'crying' || firstVisit === 'yes') {
    relevantItems.push(baseSpeechItems.find(i => i.key === 'mirror')!)
    relevantItems.push(baseSpeechItems.find(i => i.key === 'cotton')!)
  }

  switch (treatmentType) {
    case 'fluoride':
      relevantItems.push(baseSpeechItems.find(i => i.key === 'suction')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'fluorideGel')!)
      break
    case 'sealant':
      relevantItems.push(baseSpeechItems.find(i => i.key === 'suction')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'probe')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'sealantMaterial')!)
      break
    case 'extraction':
      relevantItems.push(baseSpeechItems.find(i => i.key === 'anesthesia')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'forceps')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'cotton')!)
      break
    case 'filling':
      relevantItems.push(baseSpeechItems.find(i => i.key === 'suction')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'drill')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'probe')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'anesthesia')!)
      relevantItems.push(baseSpeechItems.find(i => i.key === 'fillingMaterial')!)
      break
  }

  return {
    greeting,
    firstVisitTip,
    treatmentIntro,
    items: relevantItems
  }
}
