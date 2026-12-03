import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScheduledMessages = os.getScheduledMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScheduledMessages = os.postScheduledMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScheduledMessagesScheduledMessageId =
  os.deleteScheduledMessagesScheduledMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchScheduledMessagesScheduledMessageId =
  os.patchScheduledMessagesScheduledMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
