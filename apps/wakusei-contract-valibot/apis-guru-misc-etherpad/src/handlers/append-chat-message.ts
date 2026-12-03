import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppendChatMessage = os.getAppendChatMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppendChatMessage = os.postAppendChatMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
