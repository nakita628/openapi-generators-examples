import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMedia = os.getMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMedia = os.postMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaMediaName = os.getMediaMediaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMediaMediaName = os.putMediaMediaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMediaMediaName = os.deleteMediaMediaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaMediaNameDownload = os.getMediaMediaNameDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
