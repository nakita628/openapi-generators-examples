import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPostsIdJson = os.getPostsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsIdJson = os.putPostsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePostsIdJson = os.deletePostsIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPostsIdRepliesJson = os.getPostsIdRepliesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPostsIdLockedJson = os.putPostsIdLockedJson.handler(async ({ input }) => { throw new Error('Not implemented') })
