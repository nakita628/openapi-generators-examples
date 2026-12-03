import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClips = os.getClips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClips = os.postClips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClipsDownloads = os.getClipsDownloads.handler(async ({ input }) => { throw new Error('Not implemented') })
