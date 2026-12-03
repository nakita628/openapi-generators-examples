import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCampaigns = os.getCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaigns = os.postCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsCmpId = os.getCampaignsCmpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCampaignsCmpId = os.deleteCampaignsCmpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCampaignsCmpId = os.patchCampaignsCmpId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaignsCmpIdSend = os.postCampaignsCmpIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
