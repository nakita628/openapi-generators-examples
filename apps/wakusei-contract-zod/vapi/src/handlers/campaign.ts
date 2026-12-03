import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCampaign = os.getCampaign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaign = os.postCampaign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignId = os.getCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCampaignId = os.deleteCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCampaignId = os.patchCampaignId.handler(async ({ input }) => { throw new Error('Not implemented') })
