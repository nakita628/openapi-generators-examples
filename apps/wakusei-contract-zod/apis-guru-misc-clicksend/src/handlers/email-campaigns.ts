import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmailCampaigns = os.getEmailCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaignsPrice = os.postEmailCampaignsPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailCampaignsSend = os.postEmailCampaignsSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailCampaignsCampaignIdHistory = os.getEmailCampaignsCampaignIdHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailCampaignsEmailCampaignId = os.getEmailCampaignsEmailCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEmailCampaignsEmailCampaignId = os.putEmailCampaignsEmailCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEmailCampaignsEmailCampaignIdCancel =
  os.putEmailCampaignsEmailCampaignIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
