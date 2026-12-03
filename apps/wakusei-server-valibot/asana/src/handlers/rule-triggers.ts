import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ rule_trigger_gid: v.string(), data: v.optional(RuleTriggerRequestSchema) }))
  .output(v.partial(v.object({ data: RuleTriggerResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
