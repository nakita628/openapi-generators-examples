import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChannelsCommercial = os.postChannelsCommercial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsAds = os.getChannelsAds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsAdsScheduleSnooze = os.postChannelsAdsScheduleSnooze.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannels = os.getChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChannels = os.patchChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsEditors = os.getChannelsEditors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsFollowed = os.getChannelsFollowed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsFollowers = os.getChannelsFollowers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChannelsVips = os.getChannelsVips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChannelsVips = os.postChannelsVips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChannelsVips = os.deleteChannelsVips.handler(async ({ input }) => { throw new Error('Not implemented') })
