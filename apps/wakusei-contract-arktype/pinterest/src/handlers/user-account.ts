import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserAccount = os.getUserAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccountAnalytics = os.getUserAccountAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccountAnalyticsTopPins = os.getUserAccountAnalyticsTopPins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserAccountAnalyticsTopVideoPins = os.getUserAccountAnalyticsTopVideoPins.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserAccountBusinesses = os.getUserAccountBusinesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccountFollowers = os.getUserAccountFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccountFollowing = os.getUserAccountFollowing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccountFollowingBoards = os.getUserAccountFollowingBoards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserAccountFollowingUsername = os.postUserAccountFollowingUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserAccountWebsites = os.getUserAccountWebsites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserAccountWebsites = os.postUserAccountWebsites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserAccountWebsites = os.deleteUserAccountWebsites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserAccountWebsitesVerification = os.getUserAccountWebsitesVerification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
