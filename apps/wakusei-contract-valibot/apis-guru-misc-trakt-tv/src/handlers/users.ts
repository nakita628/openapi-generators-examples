import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersHiddenSection = os.getUsersHiddenSection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersHiddenSection = os.postUsersHiddenSection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersHiddenSectionRemove = os.postUsersHiddenSectionRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersRequests = os.getUsersRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersRequestsFollowing = os.getUsersRequestsFollowing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersRequestsId = os.postUsersRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersRequestsId = os.deleteUsersRequestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSavedFiltersSection = os.getUsersSavedFiltersSection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersSettings = os.getUsersSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdCollectionType = os.getUsersIdCollectionType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdCommentsCommentTypeType = os.getUsersIdCommentsCommentTypeType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdFollow = os.postUsersIdFollow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersIdFollow = os.deleteUsersIdFollow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdFollowers = os.getUsersIdFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdFollowing = os.getUsersIdFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdFriends = os.getUsersIdFriends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdHistoryTypeItemId = os.getUsersIdHistoryTypeItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdLikesType = os.getUsersIdLikesType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdLists = os.getUsersIdLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdLists = os.postUsersIdLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdListsCollaborations = os.getUsersIdListsCollaborations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdListsReorder = os.postUsersIdListsReorder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdListsListId = os.getUsersIdListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersIdListsListId = os.putUsersIdListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersIdListsListId = os.deleteUsersIdListsListId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdListsListIdCommentsSort = os.getUsersIdListsListIdCommentsSort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdListsListIdItems = os.postUsersIdListsListIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdListsListIdItemsRemove = os.postUsersIdListsListIdItemsRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdListsListIdItemsReorder = os.postUsersIdListsListIdItemsReorder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdListsListIdItemsType = os.getUsersIdListsListIdItemsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdListsListIdLike = os.postUsersIdListsListIdLike.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersIdListsListIdLike = os.deleteUsersIdListsListIdLike.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdListsListIdLikes = os.getUsersIdListsListIdLikes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdRatingsTypeRating = os.getUsersIdRatingsTypeRating.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdRecommendationsTypeSort = os.getUsersIdRecommendationsTypeSort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdStats = os.getUsersIdStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdWatchedType = os.getUsersIdWatchedType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdWatching = os.getUsersIdWatching.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdWatchlistTypeSort = os.getUsersIdWatchlistTypeSort.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
