import { os } from '@orpc/server'
import { BusinessRuleActivatedEventSchema } from '../components'

export const postBusinessRuleActivated = os
  .route({
    method: 'POST',
    path: '/business_rule_activated',
    summary: 'Triggered when a business rule is activated',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRuleActivatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
