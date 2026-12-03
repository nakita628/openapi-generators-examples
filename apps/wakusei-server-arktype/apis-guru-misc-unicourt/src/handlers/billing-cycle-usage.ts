import { os } from '@orpc/server'
import { type } from 'arktype'
import { BillingCycleUsageResponseSchema } from '../components'

export const getBillingCycleUsageBillingCycle = os
  .route({
    method: 'GET',
    path: '/billingCycleUsage/{billingCycle}',
    tags: ['Usage API'],
    summary: 'Specify the billing cycle to know the API usage.',
    description: 'An endpoint to obtain information on API usage for a specific billing cycle.',
  })
  .input(
    type({
      billingCycle: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters')),
    }),
  )
  .output(BillingCycleUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
