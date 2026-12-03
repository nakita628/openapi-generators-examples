import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChannelsChannelIdMessages = os.getChannelsChannelIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelsChannelIdMessages = os.postChannelsChannelIdMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelIdPresence = os.getChannelsChannelIdPresence.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelIdPresenceHistory = os.getChannelsChannelIdPresenceHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelId = os.getChannelsChannelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannels = os.getChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
