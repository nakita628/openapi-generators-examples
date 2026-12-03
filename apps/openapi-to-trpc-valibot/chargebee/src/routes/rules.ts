import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RuleSchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleId: t.procedure
    .input(v.object({ 'rule-id': v.string() }))
    .output(
      v.pipe(
        v.object({ rule: v.pipe(RuleSchema, v.description('Resource object representing rule')) }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
