import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPosts = os.getPosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsIds = os.getPostsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsIdsComments = os.getPostsIdsComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsIdsRevisions = os.getPostsIdsRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsIdsSuggestedEdits = os.getPostsIdsSuggestedEdits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPostsIdCommentsAdd = os.postPostsIdCommentsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
