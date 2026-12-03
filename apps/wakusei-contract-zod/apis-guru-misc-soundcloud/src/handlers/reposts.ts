import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRepostsPlaylistsPlaylistId = os.postRepostsPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRepostsPlaylistsPlaylistId = os.deleteRepostsPlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRepostsTracksTrackId = os.postRepostsTracksTrackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRepostsTracksTrackId = os.deleteRepostsTracksTrackId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
