import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConversations = os.getConversations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsArchiveAll = os.putConversationsArchiveAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsMarkAllRead = os.putConversationsMarkAllRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversationsSearch = os.getConversationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConversationsConversationId = os.deleteConversationsConversationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsConversationIdArchive =
  os.putConversationsConversationIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsConversationIdBlock = os.putConversationsConversationIdBlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsConversationIdMarkRead =
  os.putConversationsConversationIdMarkRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsConversationIdMessages =
  os.getConversationsConversationIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsConversationIdReply = os.postConversationsConversationIdReply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsConversationIdReport =
  os.postConversationsConversationIdReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsConversationIdUnarchive =
  os.putConversationsConversationIdUnarchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversationsConversationIdUnblock =
  os.putConversationsConversationIdUnblock.handler(async ({ input }) => { throw new Error('Not implemented') })
