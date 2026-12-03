import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPlaylists = os.postPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaylistsIdInstantMix = os.getPlaylistsIdInstantMix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaylistsPlaylistIdItems = os.getPlaylistsPlaylistIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlaylistsPlaylistIdItems = os.postPlaylistsPlaylistIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlaylistsPlaylistIdItems = os.deletePlaylistsPlaylistIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlaylistsPlaylistIdItemsItemIdMoveNewIndex =
  os.postPlaylistsPlaylistIdItemsItemIdMoveNewIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
