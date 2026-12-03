import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConversations = os.getConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversations = os.postConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationId = os.getConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsConversationId = os.putConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsConversationId = os.deleteConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsConversationIdEvents = os.getConversationsConversationIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConversationIdEvents =
  os.postConversationsConversationIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationIdEventsEventId =
  os.getConversationsConversationIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsConversationIdEventsEventId =
  os.deleteConversationsConversationIdEventsEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationIdMembers =
  os.getConversationsConversationIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConversationIdMembers =
  os.postConversationsConversationIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationIdMembersMemberId =
  os.getConversationsConversationIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsConversationIdMembersMemberId =
  os.putConversationsConversationIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsConversationIdMembersMemberId =
  os.deleteConversationsConversationIdMembersMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsConversationIdRecord = os.putConversationsConversationIdRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
