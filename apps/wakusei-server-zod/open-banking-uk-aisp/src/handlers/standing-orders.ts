import { os } from '@orpc/server'
import { OBReadStandingOrder6Schema } from '../components'

export const getStandingOrders = os
  .route({
    method: 'GET',
    path: '/standing-orders',
    tags: ['Standing Orders'],
    summary: 'Get Standing Orders',
    description:
      'Enables an AISP to retrieve Standing Order information for account(s) that the PSU has consented to.',
    successDescription: 'Standing Orders Read',
  })
  .output(OBReadStandingOrder6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
