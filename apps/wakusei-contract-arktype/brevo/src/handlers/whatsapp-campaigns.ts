import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWhatsappCampaigns = os.getWhatsappCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWhatsappCampaigns = os.postWhatsappCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWhatsappCampaignsConfig = os.getWhatsappCampaignsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWhatsappCampaignsTemplate = os.postWhatsappCampaignsTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWhatsappCampaignsTemplateList = os.getWhatsappCampaignsTemplateList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWhatsappCampaignsTemplateApprovalTemplateId =
  os.postWhatsappCampaignsTemplateApprovalTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWhatsappCampaignsCampaignId = os.getWhatsappCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWhatsappCampaignsCampaignId = os.putWhatsappCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWhatsappCampaignsCampaignId = os.deleteWhatsappCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
