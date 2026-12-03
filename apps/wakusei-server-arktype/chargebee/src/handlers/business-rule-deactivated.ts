import { os } from '@orpc/server'
import { BusinessRuleDeactivatedEventSchema } from '../components'

export const postBusinessRuleDeactivated = os
  .route({
    method: 'POST',
    path: '/business_rule_deactivated',
    summary: 'Triggered when a business rule is deactivated',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRuleDeactivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
