import { os } from '@orpc/server'
import { DonationCampaignsRequestSchema, DonationCampaignsResponseSchema } from '../components'

export const postDonationCampaigns = os
  .route({
    method: 'POST',
    path: '/donationCampaigns',
    tags: ['Donations'],
    summary: 'Get a list of donation campaigns.',
    description:
      'Queries the available donation campaigns for a donation based on the donation context (like merchant account, currency, and locale). The response contains active donation campaigns.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DonationCampaignsRequestSchema)
  .output(DonationCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
