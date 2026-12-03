import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChannelPointsCustomRewards = os.getChannelPointsCustomRewards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChannelPointsCustomRewards = os.postChannelPointsCustomRewards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChannelPointsCustomRewards = os.deleteChannelPointsCustomRewards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchChannelPointsCustomRewards = os.patchChannelPointsCustomRewards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChannelPointsCustomRewardsRedemptions =
  os.getChannelPointsCustomRewardsRedemptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChannelPointsCustomRewardsRedemptions =
  os.patchChannelPointsCustomRewardsRedemptions.handler(async ({ input }) => { throw new Error('Not implemented') })
