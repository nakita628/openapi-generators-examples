import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivities = os.getMeActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivitiesAllOwn = os.getMeActivitiesAllOwn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeActivitiesTracks = os.getMeActivitiesTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeConnections = os.getMeConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeConnectionsConnectionId = os.getMeConnectionsConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeFavoritesIds = os.getMeFavoritesIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowers = os.getMeFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowersFollowerId = os.getMeFollowersFollowerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowings = os.getMeFollowings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowingsTracks = os.getMeFollowingsTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeFollowingsUserId = os.getMeFollowingsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMeFollowingsUserId = os.putMeFollowingsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMeFollowingsUserId = os.deleteMeFollowingsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeLikesTracks = os.getMeLikesTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlaylists = os.getMePlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMePlaylistsPlaylistId = os.getMePlaylistsPlaylistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTracks = os.getMeTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeTracksTrackId = os.getMeTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
