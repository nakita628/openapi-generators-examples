import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSyncCollection = os.postSyncCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncCollectionRemove = os.postSyncCollectionRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncCollectionType = os.getSyncCollectionType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncHistory = os.postSyncHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncHistoryRemove = os.postSyncHistoryRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncHistoryTypeId = os.getSyncHistoryTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncLastActivities = os.getSyncLastActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSyncPlaybackId = os.deleteSyncPlaybackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncPlaybackType = os.getSyncPlaybackType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncRatings = os.postSyncRatings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncRatingsRemove = os.postSyncRatingsRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncRatingsTypeRating = os.getSyncRatingsTypeRating.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncRecommendations = os.postSyncRecommendations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncRecommendationsRemove = os.postSyncRecommendationsRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSyncRecommendationsReorder = os.postSyncRecommendationsReorder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSyncRecommendationsTypeSort = os.getSyncRecommendationsTypeSort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSyncWatchedType = os.getSyncWatchedType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncWatchlist = os.postSyncWatchlist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncWatchlistRemove = os.postSyncWatchlistRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSyncWatchlistReorder = os.postSyncWatchlistReorder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSyncWatchlistTypeSort = os.getSyncWatchlistTypeSort.handler(async ({ input }) => { throw new Error('Not implemented') })
