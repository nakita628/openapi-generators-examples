import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlaylists = os.getPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlaylists = os.postPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaylistsPlaylistId = os.getPlaylistsPlaylistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPlaylistsPlaylistId = os.putPlaylistsPlaylistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePlaylistsPlaylistId = os.deletePlaylistsPlaylistId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlaylistsPlaylistIdReposters = os.getPlaylistsPlaylistIdReposters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlaylistsPlaylistIdTracks = os.getPlaylistsPlaylistIdTracks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
