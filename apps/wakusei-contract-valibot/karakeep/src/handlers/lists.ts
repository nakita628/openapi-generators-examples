import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLists = os.getLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLists = os.postLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsListId = os.getListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteListsListId = os.deleteListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchListsListId = os.patchListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsListIdBookmarks = os.getListsListIdBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsListIdBookmarksBookmarkId = os.putListsListIdBookmarksBookmarkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteListsListIdBookmarksBookmarkId = os.deleteListsListIdBookmarksBookmarkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
