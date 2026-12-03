import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMe = os.putUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeAlerts = os.getUsersMeAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMeAlerts = os.putUsersMeAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersMeAlertsAlertId = os.deleteUsersMeAlertsAlertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersMeEmail = os.postUsersMeEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMeEmailNotBouncing = os.putUsersMeEmailNotBouncing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMeGroups = os.getUsersMeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMeLocation = os.putUsersMeLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeNotices = os.getUsersMeNotices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMePostLocations = os.getUsersMePostLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersMePostLocations = os.putUsersMePostLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMePosts = os.getUsersMePosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMePostsSearch = os.getUsersMePostsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeProfileImage = os.postUsersMeProfileImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeProfileImages = os.getUsersMeProfileImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeResendVerification = os.postUsersMeResendVerification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersMeResetPassword = os.postUsersMeResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersReport = os.postUsersReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdDisplay = os.getUsersUserIdDisplay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdFeedback = os.postUsersUserIdFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdFeedback = os.deleteUsersUserIdFeedback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdPosts = os.getUsersUserIdPosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdPostsSearch = os.getUsersUserIdPostsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdProfileImage = os.getUsersUserIdProfileImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
