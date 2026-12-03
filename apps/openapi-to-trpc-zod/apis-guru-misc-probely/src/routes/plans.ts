import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure.output(z.array(PlanSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
