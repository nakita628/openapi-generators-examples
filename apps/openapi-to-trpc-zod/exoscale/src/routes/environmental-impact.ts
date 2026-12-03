import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

const t = initTRPC.create()

export const environmentalImpactRouter = t.router({
  postEnvironmentalImpactEstimate: t.procedure
    .input(z.object({ sku: z.string(), metadata: z.object({}).exactOptional() }))
    .output(z.object({ impact: z.record(z.string(), ImpactValueWithUnitSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentalImpactReport: t.procedure
    .input(z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }))
    .output(ImpactBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
