import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RuleTriggerRequestSchema, RuleTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const ruleTriggersRouter = t.router({
  postRuleTriggersRuleTriggerGidRun: t.procedure
    .input(
      z.object({ rule_trigger_gid: z.string(), data: RuleTriggerRequestSchema.exactOptional() }),
    )
    .output(z.object({ data: RuleTriggerResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
