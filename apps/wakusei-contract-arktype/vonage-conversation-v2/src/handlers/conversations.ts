import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConversations = os.getConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationIdEvents = os.getConversationsConversationIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConversationIdMembers =
  os.getConversationsConversationIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
