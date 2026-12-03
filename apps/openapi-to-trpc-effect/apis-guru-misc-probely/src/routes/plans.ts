import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(PlanSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
