import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdComments = os.getUsersUserIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdFavorites = os.getUsersUserIdFavorites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdFollowers = os.getUsersUserIdFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdFollowings = os.getUsersUserIdFollowings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdFollowingsFollowingId = os.getUsersUserIdFollowingsFollowingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdLikesTracks = os.getUsersUserIdLikesTracks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdPlaylists = os.getUsersUserIdPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdTracks = os.getUsersUserIdTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdWebProfiles = os.getUsersUserIdWebProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
