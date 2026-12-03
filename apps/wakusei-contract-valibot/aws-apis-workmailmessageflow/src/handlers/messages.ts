import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessagesMessageId = os.getMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesMessageId = os.postMessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
