import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMedia = os.getMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMedia = os.postMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaId = os.getMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMediaId = os.deleteMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
