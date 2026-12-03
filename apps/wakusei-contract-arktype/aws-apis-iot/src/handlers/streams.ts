import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStreamsStreamId = os.getStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStreamsStreamId = os.postStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStreamsStreamId = os.putStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStreamsStreamId = os.deleteStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreams = os.getStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
