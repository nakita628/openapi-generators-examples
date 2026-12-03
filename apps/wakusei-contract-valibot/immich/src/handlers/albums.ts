import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlbums = os.getAlbums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlbums = os.postAlbums.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAlbumsAssets = os.putAlbumsAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlbumsStatistics = os.getAlbumsStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlbumsId = os.getAlbumsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAlbumsId = os.deleteAlbumsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAlbumsId = os.patchAlbumsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAlbumsIdAssets = os.putAlbumsIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAlbumsIdAssets = os.deleteAlbumsIdAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlbumsIdMapMarkers = os.getAlbumsIdMapMarkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAlbumsIdUserUserId = os.putAlbumsIdUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAlbumsIdUserUserId = os.deleteAlbumsIdUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAlbumsIdUsers = os.putAlbumsIdUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
