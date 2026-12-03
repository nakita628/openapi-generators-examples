import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConversationsClearUnread = os.postConversationsClearUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsSetUnread = os.postConversationsSetUnread.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversationsDelete = os.postConversationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsActivate = os.postConversationsActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
