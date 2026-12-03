import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetChatHistory = os.getGetChatHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetChatHistory = os.postGetChatHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
