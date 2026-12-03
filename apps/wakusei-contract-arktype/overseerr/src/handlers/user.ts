import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUser = os.getUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUser = os.postUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUser = os.putUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserImportFromPlex = os.postUserImportFromPlex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserRegisterPushSubscription = os.postUserRegisterPushSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdPushSubscriptions = os.getUserUserIdPushSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdPushSubscriptionEndpoint =
  os.getUserUserIdPushSubscriptionEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUserIdPushSubscriptionEndpoint =
  os.deleteUserUserIdPushSubscriptionEndpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserId = os.getUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserUserId = os.putUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUserId = os.deleteUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdRequests = os.getUserUserIdRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdQuota = os.getUserUserIdQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdWatchlist = os.getUserUserIdWatchlist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserUserIdSettingsMain = os.getUserUserIdSettingsMain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserUserIdSettingsMain = os.postUserUserIdSettingsMain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdSettingsPassword = os.getUserUserIdSettingsPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserUserIdSettingsPassword = os.postUserUserIdSettingsPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdSettingsNotifications = os.getUserUserIdSettingsNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserUserIdSettingsNotifications = os.postUserUserIdSettingsNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdSettingsPermissions = os.getUserUserIdSettingsPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserUserIdSettingsPermissions = os.postUserUserIdSettingsPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUserIdWatchData = os.getUserUserIdWatchData.handler(async ({ input }) => { throw new Error('Not implemented') })
