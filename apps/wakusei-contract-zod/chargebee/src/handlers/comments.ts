import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCommentsCommentIdDelete = os.postCommentsCommentIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommentsCommentId = os.getCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComments = os.getComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComments = os.postComments.handler(async ({ input }) => { throw new Error('Not implemented') })
