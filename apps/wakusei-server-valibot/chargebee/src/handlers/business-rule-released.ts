import { os } from '@orpc/server'
import { BusinessRuleReleasedEventSchema } from '../components'

export const postBusinessRuleReleased = os
  .route({
    method: 'POST',
    path: '/business_rule_released',
    summary: 'Triggered when a business rule is released',
    successDescription: 'Webhook received successfully',
  })
  .input(BusinessRuleReleasedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
