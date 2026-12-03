import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RulePriorityPairSchema } from '../components'

const t = initTRPC.create()

export const ActionSetRulePrioritiesRouter = t.router({
  getActionSetRulePriorities: t.procedure
    .input(
      z.object({
        RulePriorities: z.array(RulePriorityPairSchema),
        Action: z.literal('SetRulePriorities'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetRulePriorities: t.procedure
    .input(z.object({ Action: z.literal('SetRulePriorities'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
