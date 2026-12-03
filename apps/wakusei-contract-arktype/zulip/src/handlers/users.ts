import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdReactivate = os.postUsersUserIdReactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdStatus = os.getUsersUserIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdStatus = os.postUsersUserIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdOrEmailPresence = os.getUsersUserIdOrEmailPresence.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMe = os.deleteUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeApiKeyRegenerate = os.postUsersMeApiKeyRegenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMeAlertWords = os.getUsersMeAlertWords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeAlertWords = os.postUsersMeAlertWords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeAlertWords = os.deleteUsersMeAlertWords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMePresence = os.postUsersMePresence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeProfileData = os.deleteUsersMeProfileData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersMeProfileData = os.patchUsersMeProfileData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeStatus = os.postUsersMeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeStreamIdTopics = os.getUsersMeStreamIdTopics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeSubscriptions = os.getUsersMeSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeSubscriptions = os.postUsersMeSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeSubscriptions = os.deleteUsersMeSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersMeSubscriptionsMutedTopics = os.patchUsersMeSubscriptionsMutedTopics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersMeMutedUsersMutedUserId = os.postUsersMeMutedUsersMutedUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersMeMutedUsersMutedUserId = os.deleteUsersMeMutedUsersMutedUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersMeApnsDeviceToken = os.postUsersMeApnsDeviceToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersMeApnsDeviceToken = os.deleteUsersMeApnsDeviceToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersMeAndroidGcmRegId = os.postUsersMeAndroidGcmRegId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersMeAndroidGcmRegId = os.deleteUsersMeAndroidGcmRegId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdSubscriptionsStreamId = os.getUsersUserIdSubscriptionsStreamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdChannels = os.getUsersUserIdChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeAvatar = os.postUsersMeAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeAvatar = os.deleteUsersMeAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeSubscriptionsProperties = os.postUsersMeSubscriptionsProperties.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersMeSubscriptionsStreamId = os.patchUsersMeSubscriptionsStreamId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersEmail = os.getUsersEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersEmail = os.patchUsersEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserId = os.patchUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
