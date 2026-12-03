import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RulePriorityPairSchema } from '../components'

const t = initTRPC.create()

export const ActionSetRulePrioritiesRouter = t.router({
  getActionSetRulePriorities: t.procedure
    .input(
      v.object({
        RulePriorities: v.array(RulePriorityPairSchema),
        Action: v.literal('SetRulePriorities'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetRulePriorities: t.procedure
    .input(v.object({ Action: v.literal('SetRulePriorities'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
