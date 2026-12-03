import { os } from '@orpc/server'
import { RuleUpdatedEventSchema } from '../components'

export const postRuleUpdated = os
  .route({
    method: 'POST',
    path: '/rule_updated',
    summary: 'Triggered when a rule is updated',
    successDescription: 'Webhook received successfully',
  })
  .input(RuleUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
