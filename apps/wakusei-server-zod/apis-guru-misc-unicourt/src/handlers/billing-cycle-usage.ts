import { os } from '@orpc/server'
import * as z from 'zod'
import { BillingCycleUsageResponseSchema } from '../components'

export const getBillingCycleUsageBillingCycle = os
  .route({
    method: 'GET',
    path: '/billingCycleUsage/{billingCycle}',
    tags: ['Usage API'],
    summary: 'Specify the billing cycle to know the API usage.',
    description: 'An endpoint to obtain information on API usage for a specific billing cycle.',
  })
  .input(z.object({ billingCycle: z.iso.date().length(22) }))
  .output(BillingCycleUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
