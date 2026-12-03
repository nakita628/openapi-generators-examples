import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersAuthenticateByName = os.postUsersAuthenticateByName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersAuthenticateWithQuickConnect =
  os.postUsersAuthenticateWithQuickConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersForgotPassword = os.postUsersForgotPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersForgotPasswordPin = os.postUsersForgotPasswordPin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersNew = os.postUsersNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersPublic = os.getUsersPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserId = os.postUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdAuthenticate = os.postUsersUserIdAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdConfiguration = os.postUsersUserIdConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdEasyPassword = os.postUsersUserIdEasyPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdFavoriteItemsItemId = os.postUsersUserIdFavoriteItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdFavoriteItemsItemId = os.deleteUsersUserIdFavoriteItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdGroupingOptions = os.getUsersUserIdGroupingOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdImagesImageType = os.getUsersUserIdImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdImagesImageType = os.postUsersUserIdImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdImagesImageType = os.deleteUsersUserIdImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdImagesImageTypeImageIndex =
  os.getUsersUserIdImagesImageTypeImageIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdImagesImageTypeIndex = os.postUsersUserIdImagesImageTypeIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdImagesImageTypeIndex =
  os.deleteUsersUserIdImagesImageTypeIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdItems = os.getUsersUserIdItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdItemsLatest = os.getUsersUserIdItemsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdItemsResume = os.getUsersUserIdItemsResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdItemsRoot = os.getUsersUserIdItemsRoot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdItemsItemId = os.getUsersUserIdItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdItemsItemIdIntros = os.getUsersUserIdItemsItemIdIntros.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdItemsItemIdLocalTrailers =
  os.getUsersUserIdItemsItemIdLocalTrailers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdItemsItemIdRating = os.postUsersUserIdItemsItemIdRating.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdItemsItemIdRating = os.deleteUsersUserIdItemsItemIdRating.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdItemsItemIdSpecialFeatures =
  os.getUsersUserIdItemsItemIdSpecialFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPassword = os.postUsersUserIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPlayedItemsItemId = os.postUsersUserIdPlayedItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdPlayedItemsItemId = os.deleteUsersUserIdPlayedItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdPlayingItemsItemId = os.postUsersUserIdPlayingItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdPlayingItemsItemId = os.deleteUsersUserIdPlayingItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdPlayingItemsItemIdProgress =
  os.postUsersUserIdPlayingItemsItemIdProgress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPolicy = os.postUsersUserIdPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdSuggestions = os.getUsersUserIdSuggestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdViews = os.getUsersUserIdViews.handler(async ({ input }) => { throw new Error('Not implemented') })
