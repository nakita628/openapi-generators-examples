import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSendFeedback = os.getSendFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendFeedback = os.postSendFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
