import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVideosClips = os.postVideosClips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideos = os.getVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVideos = os.deleteVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
