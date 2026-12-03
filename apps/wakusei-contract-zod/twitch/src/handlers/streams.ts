import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStreamsKey = os.getStreamsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreams = os.getStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreamsFollowed = os.getStreamsFollowed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreamsMarkers = os.getStreamsMarkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStreamsMarkers = os.postStreamsMarkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreamsTags = os.getStreamsTags.handler(async ({ input }) => { throw new Error('Not implemented') })
