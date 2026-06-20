import React, { useState } from 'react'
import { View, Text, Button, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import styles from './index.module.scss'
import { communicationQuestions } from '@/data/communicationData'
import type { CommunicationQuestion } from '@/types'

const CommunicationPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const handleToggle = (id: string) => {
    setExpandedId(prev => prev === id ? null : id)
    console.log('[CommunicationPage] 展开/收起问题:', id)
  }

  const handleCopyStep = (content: string, stepTitle: string) => {
    Taro.setClipboardData({
      data: content,
      success: () => {
        Taro.showToast({
          title: `已复制「${stepTitle}」`,
          icon: 'success',
          duration: 1500
        })
        console.log('[CommunicationPage] 复制单步话术成功:', stepTitle)
      },
      fail: (err) => {
        console.error('[CommunicationPage] 复制单步话术失败:', err)
      }
    })
  }

  const handleCopyAll = (question: CommunicationQuestion) => {
    const allText = [
      `【问题】${question.title}`,
      '',
      ...question.steps.map(step => `【${step.title}】\n${step.content}`)
    ].join('\n\n')

    Taro.setClipboardData({
      data: allText,
      success: () => {
        Taro.showToast({
          title: '已复制完整沟通话术',
          icon: 'success',
          duration: 1500
        })
        console.log('[CommunicationPage] 复制完整话术成功:', question.title)
      },
      fail: (err) => {
        console.error('[CommunicationPage] 复制完整话术失败:', err)
      }
    })
  }

  const getStepTypeLabel = (type: string) => {
    switch (type) {
      case 'comfort': return '安抚'
      case 'explain': return '说明'
      case 'suggest': return '建议'
      default: return ''
    }
  }

  const getStepTypeIcon = (type: string) => {
    switch (type) {
      case 'comfort': return '💝'
      case 'explain': return '💡'
      case 'suggest': return '📋'
      default: return '📌'
    }
  }

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <Text className={styles.title}>👨‍👩‍👧 家长沟通助手</Text>
        <Text className={styles.subtitle}>先安抚 → 再说明 → 最后给建议</Text>
      </View>

      {communicationQuestions.map(question => {
        const isExpanded = expandedId === question.id
        return (
          <View
            key={question.id}
            className={classnames(styles.questionCard, isExpanded && styles.expanded)}
          >
            <View
              className={styles.questionHeader}
              onClick={() => handleToggle(question.id)}
            >
              <View className={styles.questionContent}>
                <Text className={styles.questionTitle}>{question.title}</Text>
                <Text className={styles.questionDesc}>{question.shortDesc}</Text>
              </View>
              <Text className={styles.expandIcon}>▼</Text>
            </View>

            {isExpanded && (
              <View className={styles.stepContainer}>
                {question.steps.map((step, index) => (
                  <View key={index} className={styles.stepItem}>
                    <View className={classnames(styles.stepHeader, styles[step.type])}>
                      <Text className={styles.stepIcon}>{getStepTypeIcon(step.type)}</Text>
                      <Text className={classnames(styles.stepTag, styles[step.type])}>
                        {getStepTypeLabel(step.type)}
                      </Text>
                      <Text>{step.title}</Text>
                    </View>
                    <View className={styles.stepContent}>
                      <Text>{step.content}</Text>
                      <Button
                        className={styles.copyStepBtn}
                        onClick={() => handleCopyStep(step.content, step.title)}
                      >
                        📋 复制此步话术
                      </Button>
                    </View>
                  </View>
                ))}

                <Button
                  className={styles.copyAllBtn}
                  onClick={() => handleCopyAll(question)}
                >
                  📝 一键复制完整沟通话术
                </Button>
              </View>
            )}
          </View>
        )
      })}

      {communicationQuestions.length === 0 && (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📭</Text>
          <Text>暂无沟通话术</Text>
        </View>
      )}
    </ScrollView>
  )
}

export default CommunicationPage
