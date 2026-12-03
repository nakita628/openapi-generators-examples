import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSmsCampaigns = os.getSmsCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmsCampaigns = os.postSmsCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmsCampaignsCampaignId = os.getSmsCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSmsCampaignsCampaignId = os.putSmsCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSmsCampaignsCampaignId = os.deleteSmsCampaignsCampaignId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSmsCampaignsCampaignIdExportRecipients =
  os.postSmsCampaignsCampaignIdExportRecipients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSmsCampaignsCampaignIdSendNow = os.postSmsCampaignsCampaignIdSendNow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSmsCampaignsCampaignIdSendReport = os.postSmsCampaignsCampaignIdSendReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSmsCampaignsCampaignIdSendTest = os.postSmsCampaignsCampaignIdSendTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSmsCampaignsCampaignIdStatus = os.putSmsCampaignsCampaignIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
