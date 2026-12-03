import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema, PlanSchema, PlansSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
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
    .input(z.object({ planId: z.string() }))
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsPlansPlanId: t.procedure
    .input(z.object({ planId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
