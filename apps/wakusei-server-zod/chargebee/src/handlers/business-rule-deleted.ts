import { os } from '@orpc/server'
import { BusinessRuleDeletedEventSchema } from '../components'

export const postBusinessRuleDeleted = os
  .route({
    method: 'POST',
    path: '/business_rule_deleted',
    summary: 'Triggered when a business rule is deleted',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRuleDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
