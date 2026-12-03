import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RuleSchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleId: t.procedure
    .input(z.object({ 'rule-id': z.string() }))
    .output(
      z
        .object({ rule: RuleSchema.meta({ description: 'Resource object representing rule' }) })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
