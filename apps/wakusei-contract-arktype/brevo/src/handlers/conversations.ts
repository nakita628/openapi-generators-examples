import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConversationsAgentOnlinePing = os.postConversationsAgentOnlinePing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsMessages = os.postConversationsMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsMessagesId = os.getConversationsMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsMessagesId = os.putConversationsMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsMessagesId = os.deleteConversationsMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsPushedMessages = os.postConversationsPushedMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsPushedMessagesId = os.getConversationsPushedMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsPushedMessagesId = os.putConversationsPushedMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsPushedMessagesId = os.deleteConversationsPushedMessagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsVisitorGroup = os.putConversationsVisitorGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
