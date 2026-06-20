import React, { useState, useMemo } from 'react'
import { View, Text, Button, Input, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import styles from './index.module.scss'
import { treatmentSteps, badges, generateReward } from '@/data/rewardData'
import type { Badge } from '@/types'

interface RewardResult {
  praise: string
  encouragement: string
  badge: Badge
  completedStepNames: string[]
}

const RewardPage: React.FC = () => {
  const [childName, setChildName] = useState('')
  const [ageGroup, setAgeGroup] = useState('')
  const [selectedSteps, setSelectedSteps] = useState<string[]>([])
  const [result, setResult] = useState<RewardResult | null>(null)

  const ageOptions = [
    { value: '3-5', label: '3-5岁' },
    { value: '6-8', label: '6-8岁' },
    { value: '9-12', label: '9-12岁' }
  ]

  const canGenerate = useMemo(() => {
    return ageGroup && selectedSteps.length > 0
  }, [ageGroup, selectedSteps])

  const handleStepToggle = (stepId: string) => {
    setSelectedSteps(prev => {
      if (prev.includes(stepId)) {
        return prev.filter(id => id !== stepId)
      } else {
        return [...prev, stepId]
      }
    })
  }

  const handleGenerate = () => {
    if (!canGenerate) {
      Taro.showToast({
        title: '请选择年龄段和完成步骤',
        icon: 'none',
        duration: 1500
      })
      return
    }

    try {
      const rewardResult = generateReward(childName, ageGroup, selectedSteps)
      setResult(rewardResult)
      console.log('[RewardPage] 生成奖励成功:', rewardResult.badge.name)

      Taro.pageScrollTo({
        scrollTop: 600,
        duration: 300
      })
    } catch (err) {
      console.error('[RewardPage] 生成奖励失败:', err)
      Taro.showToast({
        title: '生成失败，请重试',
        icon: 'none'
      })
    }
  }

  const handleCopy = () => {
    if (!result) return

    const copyText = [
      `【${result.badge.name}】${childName || '小朋友'}小朋友`,
      '',
      result.praise,
      '',
      '完成的真棒：',
      ...result.completedStepNames.map(name => `✓ ${name}`),
      '',
      result.encouragement
    ].join('\n')

    Taro.setClipboardData({
      data: copyText,
      success: () => {
        Taro.showToast({
          title: '已复制奖励话术',
          icon: 'success',
          duration: 1500
        })
        console.log('[RewardPage] 复制奖励话术成功')
      },
      fail: (err) => {
        console.error('[RewardPage] 复制奖励话术失败:', err)
      }
    })
  }

  const handleReset = () => {
    setChildName('')
    setAgeGroup('')
    setSelectedSteps([])
    setResult(null)
    console.log('[RewardPage] 重置表单')
  }

  const getBadgeIcon = (badgeId: string) => {
    switch (badgeId) {
      case 'gold': return '🏆'
      case 'silver': return '🥈'
      case 'bronze': return '🥉'
      default: return '🏅'
    }
  }

  const getNextBadgeHint = () => {
    const count = selectedSteps.length
    if (count >= badges[2].minSteps) return '已达到最高级别！'
    if (count >= badges[1].minSteps) return `再完成 ${badges[2].minSteps - count} 项可升级为「${badges[2].name}」`
    if (count >= badges[0].minSteps) return `再完成 ${badges[1].minSteps - count} 项可升级为「${badges[1].name}」`
    return `再完成 ${badges[0].minSteps - count} 项可获得「${badges[0].name}」`
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <Text className={styles.title}>🏅 看牙奖励中心</Text>
        <Text className={styles.subtitle}>表扬勇敢的小患者，延续诊疗体验</Text>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.inputLabel}>孩子姓名（可选）</Text>
        <Input
          className={styles.nameInput}
          placeholder="请输入孩子姓名"
          value={childName}
          onInput={(e) => setChildName(e.detail.value)}
          maxlength={10}
        />

        <Text className={styles.inputLabel}>孩子年龄段</Text>
        <View className={styles.ageGroupOptions}>
          {ageOptions.map(option => (
            <Button
              key={option.value}
              className={classnames(styles.ageOption, ageGroup === option.value && styles.active)}
              onClick={() => setAgeGroup(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </View>
      </View>

      <View className={styles.stepSection}>
        <View className={styles.sectionTitle}>
          <Text>孩子完成的步骤</Text>
          <Text className={styles.selectedCount}>已选 {selectedSteps.length} 项</Text>
        </View>
        <Text className={styles.subtitle} style={{ marginBottom: '24rpx', display: 'block' }}>
          {getNextBadgeHint()}
        </Text>
        <View className={styles.stepGrid}>
          {treatmentSteps.map(step => {
            const isSelected = selectedSteps.includes(step.id)
            return (
              <View
                key={step.id}
                className={classnames(styles.stepCard, isSelected && styles.selected)}
                onClick={() => handleStepToggle(step.id)}
              >
                <View className={styles.stepIcon}>{step.icon}</View>
                <Text className={styles.stepName}>{step.name}</Text>
                <View className={styles.checkBox} />
              </View>
            )
          })}
        </View>
      </View>

      <Button
        className={styles.generateBtn}
        disabled={!canGenerate}
        onClick={handleGenerate}
      >
        ✨ 生成专属奖励
      </Button>

      {result && (
        <View className={styles.resultSection}>
          <View className={styles.badgeCard}>
            <View
              className={styles.badgeIcon}
              style={{ background: `linear-gradient(135deg, ${result.badge.color} 0%, ${result.badge.color}CC 100%)` }}
            >
              {getBadgeIcon(result.badge.id)}
            </View>
            <Text className={styles.badgeName}>{result.badge.name}</Text>
            <Text className={styles.badgeDesc}>{result.badge.description}</Text>
          </View>

          <View className={styles.praiseCard}>
            <Text className={styles.praiseLabel}>表扬话术</Text>
            <Text className={styles.praiseText}>{result.praise}</Text>
          </View>

          <View className={styles.stepsSummary}>
            <Text className={styles.summaryLabel}>完成的真棒：</Text>
            <View className={styles.stepTags}>
              {result.completedStepNames.map((name, index) => (
                <Text key={index} className={styles.stepTag}>✓ {name}</Text>
              ))}
            </View>
          </View>

          <View className={styles.encouragementCard}>
            <Text className={styles.encouragementLabel}>鼓励语（复诊提醒可用）</Text>
            <Text className={styles.encouragementText}>{result.encouragement}</Text>
          </View>

          <Button className={styles.copyBtn} onClick={handleCopy}>
            📋 一键复制完整奖励话术
          </Button>

          <Button className={styles.resetBtn} onClick={handleReset}>
            🔄 重新生成
          </Button>
        </View>
      )}

      {!result && (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🎖️</Text>
          <Text>选择完成的步骤，生成专属奖励</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default RewardPage
