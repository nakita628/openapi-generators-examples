import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChannels = os.getChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsChannelIdFeatures = os.getChannelsChannelIdFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelIdItems = os.getChannelsChannelIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsFeatures = os.getChannelsFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsItemsLatest = os.getChannelsItemsLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
