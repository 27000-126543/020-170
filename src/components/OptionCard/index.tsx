import React from 'react'
import { View, Text } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'

interface OptionCardProps {
  label: string
  desc?: string
  active?: boolean
  onClick?: () => void
}

const OptionCard: React.FC<OptionCardProps> = ({ label, desc, active, onClick }) => {
  return (
    <View
      className={classnames(styles.optionCard, active && styles.active)}
      onClick={onClick}
    >
      <View className={styles.radioBox} />
      <View className={styles.content}>
        <Text className={styles.label}>{label}</Text>
        {desc && <Text className={styles.desc}>{desc}</Text>}
      </View>
    </View>
  )
}

export default OptionCard
