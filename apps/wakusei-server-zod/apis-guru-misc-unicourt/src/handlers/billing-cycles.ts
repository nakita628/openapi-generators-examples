import { os } from '@orpc/server'
import { BillingCyclesResponseSchema } from '../components'

export const getBillingCycles = os
  .route({
    method: 'GET',
    path: '/billingCycles',
    tags: ['Usage API'],
    summary: 'Get all the previous 12 billing cycles.',
    description: 'An endpoint to obtain information on the previous 12 billing cycles.',
  })
  .output(BillingCyclesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
