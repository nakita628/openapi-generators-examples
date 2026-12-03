import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessageCommentReactions = os.getMessageCommentReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessageCommentReactions = os.postMessageCommentReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessageCommentReactionsId = os.getMessageCommentReactionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMessageCommentReactionsId = os.deleteMessageCommentReactionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
