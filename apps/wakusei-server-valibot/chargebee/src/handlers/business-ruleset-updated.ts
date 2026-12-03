import { os } from '@orpc/server'
import { BusinessRulesetUpdatedEventSchema } from '../components'

export const postBusinessRulesetUpdated = os
  .route({
    method: 'POST',
    path: '/business_ruleset_updated',
    summary: 'Triggered when a business ruleset is updated',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRulesetUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
