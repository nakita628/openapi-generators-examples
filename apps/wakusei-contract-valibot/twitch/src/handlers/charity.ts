import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCharityCampaigns = os.getCharityCampaigns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCharityDonations = os.getCharityDonations.handler(async ({ input }) => { throw new Error('Not implemented') })
