import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postComments = os.postComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommentsRecentCommentTypeType = os.getCommentsRecentCommentTypeType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommentsTrendingCommentTypeType = os.getCommentsTrendingCommentTypeType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommentsUpdatesCommentTypeType = os.getCommentsUpdatesCommentTypeType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommentsId = os.getCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCommentsId = os.putCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommentsId = os.deleteCommentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommentsIdItem = os.getCommentsIdItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommentsIdLike = os.postCommentsIdLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCommentsIdLike = os.deleteCommentsIdLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommentsIdLikes = os.getCommentsIdLikes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommentsIdReplies = os.getCommentsIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCommentsIdReplies = os.postCommentsIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
