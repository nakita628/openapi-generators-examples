import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCampaignsDataSeries = os.getCampaignsDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsDetails = os.getCampaignsDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCampaignsList = os.getCampaignsList.handler(async ({ input }) => { throw new Error('Not implemented') })
