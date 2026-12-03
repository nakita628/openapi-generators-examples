import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

const t = initTRPC.create()

export const environmentalImpactRouter = t.router({
  postEnvironmentalImpactEstimate: t.procedure
    .input(v.object({ sku: v.string(), metadata: v.optional(v.object({})) }))
    .output(v.object({ impact: v.record(v.string(), ImpactValueWithUnitSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentalImpactReport: t.procedure
    .input(v.partial(v.object({ from: v.string(), to: v.string() })))
    .output(ImpactBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
