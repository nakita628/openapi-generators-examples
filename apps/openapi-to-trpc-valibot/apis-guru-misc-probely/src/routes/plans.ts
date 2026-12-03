import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure.output(v.array(PlanSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
