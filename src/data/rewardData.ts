import type { TreatmentStep, Badge } from '@/types'

export const treatmentSteps: TreatmentStep[] = [
  { id: '1', name: '勇敢坐牙椅', icon: '🚀' },
  { id: '2', name: '张大嘴巴', icon: '😮' },
  { id: '3', name: '配合检查', icon: '🦷' },
  { id: '4', name: '不哭闹', icon: '😊' },
  { id: '5', name: '配合漱口', icon: '💦' },
  { id: '6', name: '坚持到底', icon: '💪' },
  { id: '7', name: '涂氟完成', icon: '✨' },
  { id: '8', name: '窝沟封闭完成', icon: '🔒' },
  { id: '9', name: '补牙完成', icon: '🔧' },
  { id: '10', name: '拔牙完成', icon: '🦴' }
]

export const badges: Badge[] = [
  {
    id: 'bronze',
    name: '护牙小勇士',
    description: '完成基础检查，勇敢迈出第一步！',
    color: '#CD7F32',
    minSteps: 3
  },
  {
    id: 'silver',
    name: '超级小牙医',
    description: '配合完成治疗，表现非常棒！',
    color: '#C0C0C0',
    minSteps: 5
  },
  {
    id: 'gold',
    name: '牙牙小英雄',
    description: '全程完美配合，是所有小朋友的榜样！',
    color: '#FFD700',
    minSteps: 7
  }
]

const praiseTemplates: string[] = [
  '太棒了！{name}今天表现得真勇敢！你就是我们的{badge}！',
  '哇！{name}今天超级棒！全程都很配合，获得了{badge}勋章！',
  '{name}真厉害！顺利完成了治疗，奖励你{badge}称号！',
  '给{name}点赞！你是最勇敢的小朋友，获得{badge}荣誉！',
  '{name}表现太出色了！医生阿姨/叔叔都夸你呢，荣获{badge}！'
]

const encouragementByAge: Record<string, string[]> = {
  '3-5': [
    '记得回家要认真刷牙，下次来我们再检查你的牙齿宝宝有没有变强壮哦~',
    '今天你表现得太好了！回家可以给爸爸妈妈展示一下你漂亮的牙齿~',
    '牙仙子会记住勇敢的小朋友，你要继续保持哦！'
  ],
  '6-8': [
    '继续保持良好的刷牙习惯，每颗牙齿都要刷到哦！三个月后我们再检查。',
    '你真的长大了！治疗过程中一点都不害怕，是弟弟妹妹们的好榜样。',
    '继续加油，保护好你的恒牙，它们要陪你一辈子呢！'
  ],
  '9-12': [
    '治疗完成得很顺利，记得按医嘱注意事项，有任何不适随时联系我们。',
    '你的配合让治疗效率提高了很多，继续保持口腔卫生，定期复查。',
    '恭喜你完成了这次治疗，你的口腔健康意识很棒！'
  ]
}

export function generateReward(
  childName: string,
  ageGroup: string,
  completedSteps: string[]
): {
  praise: string
  encouragement: string
  badge: Badge
  completedStepNames: string[]
} {
  const stepCount = completedSteps.length
  let badge = badges[0]
  if (stepCount >= badges[2].minSteps) {
    badge = badges[2]
  } else if (stepCount >= badges[1].minSteps) {
    badge = badges[1]
  }

  const template = praiseTemplates[Math.floor(Math.random() * praiseTemplates.length)]
  const praise = template.replace('{name}', childName || '小朋友').replace('{badge}', badge.name)

  const encouragements = encouragementByAge[ageGroup] || encouragementByAge['6-8']
  const encouragement = encouragements[Math.floor(Math.random() * encouragements.length)]

  const completedStepNames = completedSteps
    .map(id => treatmentSteps.find(s => s.id === id)?.name || '')
    .filter(Boolean)

  return {
    praise,
    encouragement,
    badge,
    completedStepNames
  }
}
