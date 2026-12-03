import { os } from '@orpc/server'
import { BusinessRuleCreatedEventSchema } from '../components'

export const postBusinessRuleCreated = os
  .route({
    method: 'POST',
    path: '/business_rule_created',
    summary: 'Triggered when a business rule is created',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRuleCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
