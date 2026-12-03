import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSsfStreams = os.getSsfStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSsfStreamsUuid = os.getSsfStreamsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSsfStreamsUuid = os.deleteSsfStreamsUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
