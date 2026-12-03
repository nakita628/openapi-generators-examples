import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptySchema, PlanSchema, PlansSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    )
    .output(PlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPlans: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansPlanId: t.procedure
    .input(v.object({ planId: v.string() }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPlansPlanId: t.procedure
    .input(v.object({ planId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
