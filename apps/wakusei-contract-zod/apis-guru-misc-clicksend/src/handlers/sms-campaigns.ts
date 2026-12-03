import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSmsCampaigns = os.getSmsCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmsCampaignsPrice = os.postSmsCampaignsPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmsCampaignsSend = os.postSmsCampaignsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsCampaignsCampaignIdLinkExportFilenameFilename =
  os.getSmsCampaignsCampaignIdLinkExportFilenameFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsCampaignsCampaignIdLinkStatistics =
  os.getSmsCampaignsCampaignIdLinkStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsCampaignsCampaignIdLinkTracking =
  os.getSmsCampaignsCampaignIdLinkTracking.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsCampaignsSmsCampaignId = os.getSmsCampaignsSmsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSmsCampaignsSmsCampaignId = os.putSmsCampaignsSmsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSmsCampaignsSmsCampaignIdCancel = os.putSmsCampaignsSmsCampaignIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
