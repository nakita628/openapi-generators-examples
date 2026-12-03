import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCampaigns = os.getCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaigns = os.postCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCampaignsId = os.putCampaignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCampaignsId = os.deleteCampaignsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCampaignsIdResume = os.patchCampaignsIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCampaignsIdSchedule = os.patchCampaignsIdSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCampaignsIdStop = os.patchCampaignsIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCampaignsIdTest = os.postCampaignsIdTest.handler(async ({ input }) => { throw new Error('Not implemented') })
