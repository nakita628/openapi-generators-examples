import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChannels = os.postChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChannels = os.putChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsId = os.deleteChannelsId.handler(async ({ input }) => { throw new Error('Not implemented') })
