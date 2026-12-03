import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChannels = os.getChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannels = os.postChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsChannelName = os.getChannelsChannelName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChannelsChannelName = os.putChannelsChannelName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsChannelName = os.deleteChannelsChannelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelNameSample = os.getChannelsChannelNameSample.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
