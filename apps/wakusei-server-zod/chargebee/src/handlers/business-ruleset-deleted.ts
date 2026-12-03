import { os } from '@orpc/server'
import { BusinessRulesetDeletedEventSchema } from '../components'

export const postBusinessRulesetDeleted = os
  .route({
    method: 'POST',
    path: '/business_ruleset_deleted',
    summary: 'Triggered when a business ruleset is deleted',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRulesetDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
