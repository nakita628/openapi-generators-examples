import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlaylistsItemIdInstantMix = os.getPlaylistsItemIdInstantMix.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlaylists = os.postPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaylistsPlaylistId = os.getPlaylistsPlaylistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlaylistsPlaylistId = os.postPlaylistsPlaylistId.handler(async ({ input }) => { throw new Error('Not implemented') })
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
export const getPlaylistsPlaylistIdUsers = os.getPlaylistsPlaylistIdUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlaylistsPlaylistIdUsersUserId = os.getPlaylistsPlaylistIdUsersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlaylistsPlaylistIdUsersUserId = os.postPlaylistsPlaylistIdUsersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePlaylistsPlaylistIdUsersUserId = os.deletePlaylistsPlaylistIdUsersUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
