import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBookmarks = os.getBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookmarks = os.postBookmarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookmarksSearch = os.getBookmarksSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookmarksCheckUrl = os.getBookmarksCheckUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookmarksBookmarkId = os.getBookmarksBookmarkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBookmarksBookmarkId = os.deleteBookmarksBookmarkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBookmarksBookmarkId = os.patchBookmarksBookmarkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookmarksBookmarkIdContent = os.getBookmarksBookmarkIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBookmarksBookmarkIdSummarize = os.postBookmarksBookmarkIdSummarize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBookmarksBookmarkIdTags = os.postBookmarksBookmarkIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBookmarksBookmarkIdTags = os.deleteBookmarksBookmarkIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBookmarksBookmarkIdLists = os.getBookmarksBookmarkIdLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBookmarksBookmarkIdHighlights = os.getBookmarksBookmarkIdHighlights.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBookmarksBookmarkIdAssets = os.postBookmarksBookmarkIdAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBookmarksBookmarkIdAssetsAssetId = os.putBookmarksBookmarkIdAssetsAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBookmarksBookmarkIdAssetsAssetId =
  os.deleteBookmarksBookmarkIdAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
