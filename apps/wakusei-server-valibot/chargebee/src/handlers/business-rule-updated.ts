import { os } from '@orpc/server'
import { BusinessRuleUpdatedEventSchema } from '../components'

export const postBusinessRuleUpdated = os
  .route({
    method: 'POST',
    path: '/business_rule_updated',
    summary: 'Triggered when a business rule is updated',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRuleUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
