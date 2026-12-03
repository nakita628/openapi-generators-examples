import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChannels = os.getChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsChannelBroadcasts = os.getChannelsChannelBroadcasts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelHighlights = os.getChannelsChannelHighlights.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelProgrammes = os.getChannelsChannelProgrammes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelsChannelScheduleDate = os.getChannelsChannelScheduleDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
