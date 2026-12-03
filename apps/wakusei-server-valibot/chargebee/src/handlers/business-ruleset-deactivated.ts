import { os } from '@orpc/server'
import { BusinessRulesetDeactivatedEventSchema } from '../components'

export const postBusinessRulesetDeactivated = os
  .route({
    method: 'POST',
    path: '/business_ruleset_deactivated',
    summary: 'Triggered when a business ruleset is deactivated',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRulesetDeactivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
