import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PriceScheduleSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReservedInstancesListingRouter = t.router({
  getActionCreateReservedInstancesListing: t.procedure
    .input(
      v.object({
        ClientToken: v.string(),
        InstanceCount: v.pipe(v.number(), v.integer()),
        PriceSchedules: v.array(v.intersect([PriceScheduleSpecificationSchema, v.any()])),
        ReservedInstancesId: v.string(),
        Action: v.literal('CreateReservedInstancesListing'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReservedInstancesListing: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateReservedInstancesListing'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
