import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersSearch = os.getUsersSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsername = os.getUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameActivitiesFeeds = os.getUsersUsernameActivitiesFeeds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameFollowers = os.getUsersUsernameFollowers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameFollowing = os.getUsersUsernameFollowing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameFollowingTarget = os.getUsersUsernameFollowingTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameGpgKeys = os.getUsersUsernameGpgKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameHeatmap = os.getUsersUsernameHeatmap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameKeys = os.getUsersUsernameKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameOrgs = os.getUsersUsernameOrgs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameOrgsOrgPermissions = os.getUsersUsernameOrgsOrgPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameProjects = os.getUsersUsernameProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameRepos = os.getUsersUsernameRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameStarred = os.getUsersUsernameStarred.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsernameSubscriptions = os.getUsersUsernameSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUsernameTokens = os.getUsersUsernameTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUsernameTokens = os.postUsersUsernameTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUsernameTokensToken = os.deleteUsersUsernameTokensToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
