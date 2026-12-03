import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserId = os.getUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserId = os.postUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdApprove = os.postUserIdApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserIdDeleteAccount = os.deleteUserIdDeleteAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdDocuments = os.getUserIdDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdDowngradeProofreader = os.postUserIdDowngradeProofreader.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdEarnings = os.getUserIdEarnings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdFreezeAccount = os.postUserIdFreezeAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdMakeProofreader = os.postUserIdMakeProofreader.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserIdNotificationsSubscribe = os.postUserIdNotificationsSubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserIdNotificationsUnsubscribe = os.postUserIdNotificationsUnsubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdPayment = os.getUserIdPayment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdPayment = os.postUserIdPayment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdPermissions = os.getUserIdPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdProfilePicture = os.postUserIdProfilePicture.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdProjectsVendor = os.getUserIdProjectsVendor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdReject = os.postUserIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdResendEmailConfirmation = os.postUserIdResendEmailConfirmation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdResponsivity = os.getUserIdResponsivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdStats = os.getUserIdStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserIdStatsPopularPairs = os.getUserIdStatsPopularPairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdStatsProjects = os.getUserIdStatsProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdSuspend = os.postUserIdSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdUnfreezeAccount = os.postUserIdUnfreezeAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserIdUserGroups = os.getUserIdUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserIdUserGroups = os.postUserIdUserGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
