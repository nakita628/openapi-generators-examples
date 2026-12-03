import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConversationList = os.postConversationList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationSync = os.postConversationSync.handler(async ({ input }) => { throw new Error('Not implemented') })
