import { os } from '@orpc/server'
import * as z from 'zod'
import { RuleTriggerRequestSchema, RuleTriggerResponseSchema } from '../components'

export const postRuleTriggersRuleTriggerGidRun = os
  .route({
    method: 'POST',
    path: '/rule_triggers/{rule_trigger_gid}/run',
    tags: ['Rules'],
    summary: 'Trigger a rule',
    description:
      'Trigger a rule which uses an ["incoming web request"](/docs/incoming-web-requests) trigger.',
    successDescription: 'Successfully triggered a rule.',
  })
  .input(z.object({ rule_trigger_gid: z.string(), data: RuleTriggerRequestSchema.exactOptional() }))
  .output(z.object({ data: RuleTriggerResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
