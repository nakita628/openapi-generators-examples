import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStaticWebVideosFilename = os.getStaticWebVideosFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStaticWebVideosPrivateFilename = os.getStaticWebVideosPrivateFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStaticStreamingPlaylistsHlsFilename =
  os.getStaticStreamingPlaylistsHlsFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStaticStreamingPlaylistsHlsPrivateFilename =
  os.getStaticStreamingPlaylistsHlsPrivateFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
