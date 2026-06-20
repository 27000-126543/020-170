export type AgeGroup = '3-5' | '6-8' | '9-12'

export type FirstVisit = 'yes' | 'no'

export type CryingLevel = 'calm' | 'nervous' | 'crying'

export type TreatmentType = 'fluoride' | 'sealant' | 'extraction' | 'filling'

export interface SpeechForm {
  ageGroup: AgeGroup | ''
  firstVisit: FirstVisit | ''
  cryingLevel: CryingLevel | ''
  treatmentType: TreatmentType | ''
}

export interface SpeechItem {
  key: string
  title: string
  realName: string
  funName: string
  description: string
}

export interface CommunicationQuestion {
  id: string
  title: string
  shortDesc: string
  steps: {
    type: 'comfort' | 'explain' | 'suggest'
    title: string
    content: string
  }[]
}

export interface TreatmentStep {
  id: string
  name: string
  icon: string
}

export interface Badge {
  id: string
  name: string
  description: string
  color: string
  minSteps: number
}

export interface RewardResult {
  praise: string
  badge: Badge
  completedSteps: string[]
}
