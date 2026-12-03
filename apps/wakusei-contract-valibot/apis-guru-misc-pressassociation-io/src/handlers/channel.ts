import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChannel = os.getChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelChannelId = os.getChannelChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
