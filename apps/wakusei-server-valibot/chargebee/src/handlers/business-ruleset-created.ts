import { os } from '@orpc/server'
import { BusinessRulesetCreatedEventSchema } from '../components'

export const postBusinessRulesetCreated = os
  .route({
    method: 'POST',
    path: '/business_ruleset_created',
    summary: 'Triggered when a business ruleset is created',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRulesetCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
