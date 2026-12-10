import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServicePlanSchema, ServicePlansCollectionSchema } from '../components'

const t = initTRPC.create()

export const servicePlansRouter = t.router({
  getServicePlans: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(ServicePlansCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePlansId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(ServicePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
