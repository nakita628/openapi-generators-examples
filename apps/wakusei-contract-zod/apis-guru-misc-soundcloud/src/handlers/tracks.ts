import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTracks = os.getTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTracks = os.postTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTracksTrackId = os.getTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTracksTrackId = os.putTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTracksTrackId = os.deleteTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTracksTrackIdComments = os.getTracksTrackIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTracksTrackIdComments = os.postTracksTrackIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTracksTrackIdFavoriters = os.getTracksTrackIdFavoriters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTracksTrackIdRelated = os.getTracksTrackIdRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTracksTrackIdReposters = os.getTracksTrackIdReposters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTracksTrackIdStreams = os.getTracksTrackIdStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
