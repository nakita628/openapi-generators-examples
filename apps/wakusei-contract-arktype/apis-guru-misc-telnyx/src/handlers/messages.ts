import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMessages = os.postMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesLongCode = os.postMessagesLongCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesNumberPool = os.postMessagesNumberPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesShortCode = os.postMessagesShortCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesId = os.getMessagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
