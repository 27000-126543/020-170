import React, { useState, useMemo } from 'react'
import { View, Text, Button, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import styles from './index.module.scss'
import OptionCard from '@/components/OptionCard'
import SpeechCard from '@/components/SpeechCard'
import type { SpeechForm, AgeGroup, FirstVisit, CryingLevel, TreatmentType, SpeechItem } from '@/types'
import {
  ageGroupOptions,
  firstVisitOptions,
  cryingLevelOptions,
  treatmentTypeOptions,
  generateSpeech
} from '@/data/speechData'

interface SpeechResult {
  greeting: string
  firstVisitTip: string
  treatmentIntro: string
  items: SpeechItem[]
}

const SpeechPage: React.FC = () => {
  const [form, setForm] = useState<SpeechForm>({
    ageGroup: '',
    firstVisit: '',
    cryingLevel: '',
    treatmentType: ''
  })
  const [result, setResult] = useState<SpeechResult | null>(null)

  const isFormComplete = useMemo(() => {
    return form.ageGroup && form.firstVisit && form.cryingLevel && form.treatmentType
  }, [form])

  const handleSelect = (field: keyof SpeechForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    console.log('[SpeechPage] 选择更新:', field, '=', value)
  }

  const handleGenerate = () => {
    if (!isFormComplete) {
      Taro.showToast({
        title: '请先完成所有选项',
        icon: 'none',
        duration: 1500
      })
      return
    }

    try {
      const speechResult = generateSpeech(
        form.ageGroup as AgeGroup,
        form.firstVisit as FirstVisit,
        form.cryingLevel as CryingLevel,
        form.treatmentType as TreatmentType
      )
      setResult(speechResult)
      console.log('[SpeechPage] 生成话术成功，共', speechResult.items.length, '个设备话术')

      Taro.pageScrollTo({
        scrollTop: 500,
        duration: 300
      })
    } catch (err) {
      console.error('[SpeechPage] 生成话术失败:', err)
      Taro.showToast({
        title: '生成失败，请重试',
        icon: 'none'
      })
    }
  }

  const handleCopyAll = () => {
    if (!result) return

    const allText = [
      '【问候语】',
      result.greeting,
      '',
      '【就诊介绍】',
      result.firstVisitTip,
      '',
      '【治疗说明】',
      result.treatmentIntro,
      '',
      '【设备介绍】',
      ...result.items.map(item => `${item.funName}：${item.description}`)
    ].join('\n')

    Taro.setClipboardData({
      data: allText,
      success: () => {
        Taro.showToast({
          title: '已复制全部话术',
          icon: 'success',
          duration: 1500
        })
        console.log('[SpeechPage] 复制全部话术成功')
      },
      fail: (err) => {
        console.error('[SpeechPage] 复制全部话术失败:', err)
      }
    })
  }

  const handleReset = () => {
    setForm({
      ageGroup: '',
      firstVisit: '',
      cryingLevel: '',
      treatmentType: ''
    })
    setResult(null)
    console.log('[SpeechPage] 重置表单')
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <Text className={styles.title}>🎈 童趣接诊助手</Text>
        <Text className={styles.subtitle}>选择孩子情况，一键生成安抚话术</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>孩子年龄段</Text>
        {ageGroupOptions.map(option => (
          <OptionCard
            key={option.value}
            label={option.label}
            desc={option.desc}
            active={form.ageGroup === option.value}
            onClick={() => handleSelect('ageGroup', option.value)}
          />
        ))}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>是否第一次看牙</Text>
        {firstVisitOptions.map(option => (
          <OptionCard
            key={option.value}
            label={option.label}
            desc={option.desc}
            active={form.firstVisit === option.value}
            onClick={() => handleSelect('firstVisit', option.value)}
          />
        ))}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>孩子情绪状态</Text>
        {cryingLevelOptions.map(option => (
          <OptionCard
            key={option.value}
            label={option.label}
            desc={option.desc}
            active={form.cryingLevel === option.value}
            onClick={() => handleSelect('cryingLevel', option.value)}
          />
        ))}
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>今天的治疗项目</Text>
        {treatmentTypeOptions.map(option => (
          <OptionCard
            key={option.value}
            label={option.label}
            desc={option.desc}
            active={form.treatmentType === option.value}
            onClick={() => handleSelect('treatmentType', option.value)}
          />
        ))}
      </View>

      <Button
        className={styles.generateBtn}
        disabled={!isFormComplete}
        onClick={handleGenerate}
      >
        ✨ 生成童趣话术
      </Button>

      {result && (
        <View className={styles.resultSection}>
          <Text className={styles.resultTitle}>🎯 接诊话术</Text>

          <View className={styles.greetingCard}>
            <Text className={styles.greetingLabel}>问候语</Text>
            <Text className={styles.greetingText}>{result.greeting}</Text>
          </View>

          <View className={styles.greetingCard}>
            <Text className={styles.greetingLabel}>就诊介绍</Text>
            <Text className={styles.greetingText}>{result.firstVisitTip}</Text>
          </View>

          <View className={styles.greetingCard}>
            <Text className={styles.greetingLabel}>治疗说明</Text>
            <Text className={styles.greetingText}>{result.treatmentIntro}</Text>
          </View>

          <Button className={styles.copyAllBtn} onClick={handleCopyAll}>
            📋 一键复制全部话术
          </Button>

          <Text className={styles.resultTitle}>🔧 设备趣味介绍</Text>
          {result.items.map(item => (
            <SpeechCard key={item.key} item={item} />
          ))}

          <Button
            className={styles.generateBtn}
            onClick={handleReset}
            style={{ background: '#fff', color: '#FF7B89', border: '2rpx solid #FF9EAA' }}
          >
            🔄 重新选择
          </Button>
        </View>
      )}

      {!result && (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🦷</Text>
          <Text>完成所有选项后，点击生成按钮</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default SpeechPage
