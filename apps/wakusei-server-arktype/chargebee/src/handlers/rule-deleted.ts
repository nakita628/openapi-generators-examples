import { os } from '@orpc/server'
import { RuleDeletedEventSchema } from '../components'

export const postRuleDeleted = os
  .route({
    method: 'POST',
    path: '/rule_deleted',
    summary: 'Triggered when a rule is deleted',
    successDescription: 'Webhook received successfully',
  })
  .input(RuleDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
