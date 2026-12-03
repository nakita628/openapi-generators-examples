import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RuleTriggerRequestSchema, RuleTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const ruleTriggersRouter = t.router({
  postRuleTriggersRuleTriggerGidRun: t.procedure
    .input(v.object({ rule_trigger_gid: v.string(), data: v.optional(RuleTriggerRequestSchema) }))
    .output(v.partial(v.object({ data: RuleTriggerResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
