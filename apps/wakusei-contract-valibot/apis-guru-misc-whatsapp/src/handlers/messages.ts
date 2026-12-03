import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMessages = os.postMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMessagesMessageID = os.putMessagesMessageID.handler(async ({ input }) => { throw new Error('Not implemented') })
