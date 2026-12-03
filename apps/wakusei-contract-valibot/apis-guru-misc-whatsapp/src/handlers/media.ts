import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMedia = os.postMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaMediaId = os.getMediaMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMediaMediaId = os.deleteMediaMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
