// src/utils/qiankun-actions.js（独立文件）
import { initGlobalState } from 'qiankun'

// 只初始化一次，导出通信实例
const initialState = {}
export const qiankunActions = initGlobalState(initialState)

// 可选：封装便捷方法，简化调用
export const setGlobalMessage = (msg) => {
    qiankunActions.setGlobalState({ message: msg })
}