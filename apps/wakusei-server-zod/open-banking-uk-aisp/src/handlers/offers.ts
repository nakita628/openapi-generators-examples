import { os } from '@orpc/server'
import { OBReadOffer1Schema } from '../components'

export const getOffers = os
  .route({
    method: 'GET',
    path: '/offers',
    tags: ['Offers'],
    summary: 'Get Offers',
    description:
      'Enables an AISP to retrieve any offer information for account(s) that the PSU has consented to.',
    successDescription: 'Offers Read',
  })
  .output(OBReadOffer1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
