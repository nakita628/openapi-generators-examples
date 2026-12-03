import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBookmarks = os.getBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookmarks = os.postBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookmarksId = os.getBookmarksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBookmarksId = os.putBookmarksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBookmarksId = os.deleteBookmarksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookmarksIdRawBody = os.getBookmarksIdRawBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookmarksIdTrigger = os.postBookmarksIdTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
