import React from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import styles from './index.module.scss'
import type { SpeechItem } from '@/types'

interface SpeechCardProps {
  item: SpeechItem
}

const SpeechCard: React.FC<SpeechCardProps> = ({ item }) => {
  const handleCopy = () => {
    Taro.setClipboardData({
      data: item.description,
      success: () => {
        Taro.showToast({
          title: '已复制话术',
          icon: 'success',
          duration: 1500
        })
        console.log('[SpeechCard] 复制话术成功:', item.key)
      },
      fail: (err) => {
        console.error('[SpeechCard] 复制话术失败:', err)
      }
    })
  }

  return (
    <View className={styles.speechCard}>
      <View className={styles.header}>
        <Text className={styles.title}>{item.title}</Text>
        <Text className={styles.realName}>原名：{item.realName}</Text>
      </View>
      <View className={styles.funName}>{item.funName}</View>
      <Text className={styles.description}>{item.description}</Text>
      <Button className={styles.copyBtn} onClick={handleCopy}>
        复制话术
      </Button>
    </View>
  )
}

export default SpeechCard
