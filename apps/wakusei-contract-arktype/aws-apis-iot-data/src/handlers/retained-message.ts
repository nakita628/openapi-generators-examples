import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRetainedMessageTopic = os.getRetainedMessageTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetainedMessage = os.getRetainedMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
