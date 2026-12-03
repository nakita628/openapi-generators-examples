import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InferenceCostSetRangeResponseSchema, InferenceCostSetResponseSchema } from '../components'

const t = initTRPC.create()

export const inferenceCostRouter = t.router({
  getInferenceCostTotal: t.procedure
    .input(
      v.object({
        window: v.string(),
        costBasis: v.optional(v.picklist(['allocation', 'usage']), 'allocation'),
        aggregate: v.optional(v.string()),
        accumulate: v.optional(v.picklist(['hour', 'day', 'week', 'month'])),
        filter: v.optional(v.string()),
      }),
    )
    .output(InferenceCostSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInferenceCostTimeseries: t.procedure
    .input(
      v.object({
        window: v.string(),
        accumulate: v.picklist(['hour', 'day', 'week', 'month']),
        costBasis: v.optional(v.picklist(['allocation', 'usage']), 'allocation'),
        aggregate: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(InferenceCostSetRangeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
