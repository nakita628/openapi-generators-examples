import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStaticStreamingPlaylistsHlsPrivateFilename =
  os.getStaticStreamingPlaylistsHlsPrivateFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStaticStreamingPlaylistsHlsFilename =
  os.getStaticStreamingPlaylistsHlsFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStaticWebseedPrivateFilename = os.getStaticWebseedPrivateFilename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStaticWebseedFilename = os.getStaticWebseedFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
