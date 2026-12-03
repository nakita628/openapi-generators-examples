import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmailCampaigns = os.getEmailCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaigns = os.postEmailCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaignsImages = os.postEmailCampaignsImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailCampaignsCampaignId = os.getEmailCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEmailCampaignsCampaignId = os.putEmailCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEmailCampaignsCampaignId = os.deleteEmailCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailCampaignsCampaignIdAbTestCampaignResult =
  os.getEmailCampaignsCampaignIdAbTestCampaignResult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaignsCampaignIdExportRecipients =
  os.postEmailCampaignsCampaignIdExportRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaignsCampaignIdSendNow = os.postEmailCampaignsCampaignIdSendNow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEmailCampaignsCampaignIdSendReport =
  os.postEmailCampaignsCampaignIdSendReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaignsCampaignIdSendTest = os.postEmailCampaignsCampaignIdSendTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailCampaignsCampaignIdSharedUrl = os.getEmailCampaignsCampaignIdSharedUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEmailCampaignsCampaignIdStatus = os.putEmailCampaignsCampaignIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
