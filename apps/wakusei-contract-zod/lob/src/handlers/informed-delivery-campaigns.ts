import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInformedDeliveryCampaigns = os.getInformedDeliveryCampaigns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInformedDeliveryCampaigns = os.postInformedDeliveryCampaigns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInformedDeliveryCampaignsUspsCampaignId =
  os.getInformedDeliveryCampaignsUspsCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInformedDeliveryCampaignsUspsCampaignId =
  os.patchInformedDeliveryCampaignsUspsCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
