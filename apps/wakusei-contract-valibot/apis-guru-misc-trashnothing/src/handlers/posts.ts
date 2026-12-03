import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPosts = os.getPosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPosts = os.postPosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsAll = os.getPostsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsAllChanges = os.getPostsAllChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsMultiple = os.getPostsMultiple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsSearch = os.getPostsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsPostId = os.getPostsPostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsPostId = os.putPostsPostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePostsPostId = os.deletePostsPostId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsPostIdBookmark = os.putPostsPostIdBookmark.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePostsPostIdBookmark = os.deletePostsPostIdBookmark.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPostsPostIdDisplay = os.getPostsPostIdDisplay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsPostIdPromise = os.putPostsPostIdPromise.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostsPostIdReply = os.postPostsPostIdReply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostsPostIdReport = os.postPostsPostIdReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsPostIdSatisfy = os.putPostsPostIdSatisfy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPostsPostIdShare = os.postPostsPostIdShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsPostIdUnpromise = os.putPostsPostIdUnpromise.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsPostIdWithdraw = os.putPostsPostIdWithdraw.handler(async ({ input }) => { throw new Error('Not implemented') })
