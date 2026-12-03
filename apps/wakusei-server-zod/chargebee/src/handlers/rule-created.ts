import { os } from '@orpc/server'
import { RuleCreatedEventSchema } from '../components'

export const postRuleCreated = os
  .route({
    method: 'POST',
    path: '/rule_created',
    summary: 'Triggered when a rule is created',
    successDescription: 'Webhook received successfully',
  })
  .input(RuleCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
