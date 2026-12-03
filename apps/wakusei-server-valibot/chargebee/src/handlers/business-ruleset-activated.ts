import { os } from '@orpc/server'
import { BusinessRulesetActivatedEventSchema } from '../components'

export const postBusinessRulesetActivated = os
  .route({
    method: 'POST',
    path: '/business_ruleset_activated',
    summary: 'Triggered when a business ruleset is activated',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRulesetActivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
