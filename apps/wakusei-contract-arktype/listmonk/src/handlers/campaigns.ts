import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCampaigns = os.getCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaigns = os.postCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsId = os.getCampaignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCampaignsId = os.putCampaignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCampaignsId = os.deleteCampaignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsRunningStats = os.getCampaignsRunningStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsAnalyticsType = os.getCampaignsAnalyticsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCampaignsIdPreview = os.getCampaignsIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaignsIdPreview = os.postCampaignsIdPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaignsIdText = os.postCampaignsIdText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCampaignsIdStatus = os.putCampaignsIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCampaignsIdArchive = os.putCampaignsIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaignsIdContent = os.postCampaignsIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaignsIdTest = os.postCampaignsIdTest.handler(async ({ input }) => { throw new Error('Not implemented') })
