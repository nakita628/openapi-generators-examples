import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMedia = os.getMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMediaMediaId = os.deleteMediaMediaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMediaMediaIdStatus = os.postMediaMediaIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMediaMediaIdWatchData = os.getMediaMediaIdWatchData.handler(async ({ input }) => { throw new Error('Not implemented') })
