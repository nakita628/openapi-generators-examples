import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlaylists = os.getPlaylists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlaylistsId = os.getPlaylistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
