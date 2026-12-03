import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCampaigns = os.getCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaigns = os.postCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsCampaignId = os.getCampaignsCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCampaignsCampaignId = os.deleteCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCampaignsCampaignId = os.patchCampaignsCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsCampaignIdSchedules = os.getCampaignsCampaignIdSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCampaignsCampaignIdSchedules = os.postCampaignsCampaignIdSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCampaignsCampaignIdSchedules = os.deleteCampaignsCampaignIdSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCampaignsCampaignIdSchedules = os.patchCampaignsCampaignIdSchedules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCampaignsCampaignIdSchedulesNow = os.postCampaignsCampaignIdSchedulesNow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCampaignsCampaignIdSchedulesTest = os.postCampaignsCampaignIdSchedulesTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
