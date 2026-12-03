import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InferenceCostSetRangeResponseSchema, InferenceCostSetResponseSchema } from '../components'

const t = initTRPC.create()

export const inferenceCostRouter = t.router({
  getInferenceCostTotal: t.procedure
    .input(
      z.object({
        window: z.string(),
        costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
        aggregate: z.string().exactOptional(),
        accumulate: z.enum(['hour', 'day', 'week', 'month']).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(InferenceCostSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceCostTimeseries: t.procedure
    .input(
      z.object({
        window: z.string(),
        accumulate: z.enum(['hour', 'day', 'week', 'month']),
        costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
        aggregate: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(InferenceCostSetRangeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
