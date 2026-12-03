import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLikesPlaylistsPlaylistId = os.postLikesPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLikesPlaylistsPlaylistId = os.deleteLikesPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLikesTracksTrackId = os.postLikesTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLikesTracksTrackId = os.deleteLikesTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
