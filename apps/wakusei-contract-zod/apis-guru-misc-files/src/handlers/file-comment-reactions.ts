import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFileCommentReactions = os.postFileCommentReactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFileCommentReactionsId = os.deleteFileCommentReactionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
