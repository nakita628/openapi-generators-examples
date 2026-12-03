import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserbyidId = os.getUsersUserbyidId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameFull = os.getUsersUsernameFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsername = os.getUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameStatistics = os.getUsersUsernameStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameFavorites = os.getUsersUsernameFavorites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameUserupdates = os.getUsersUsernameUserupdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameAbout = os.getUsersUsernameAbout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameHistory = os.getUsersUsernameHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameFriends = os.getUsersUsernameFriends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameAnimelist = os.getUsersUsernameAnimelist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameMangalist = os.getUsersUsernameMangalist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameReviews = os.getUsersUsernameReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameRecommendations = os.getUsersUsernameRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameClubs = os.getUsersUsernameClubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameExternal = os.getUsersUsernameExternal.handler(async ({ input }) => { throw new Error('Not implemented') })
