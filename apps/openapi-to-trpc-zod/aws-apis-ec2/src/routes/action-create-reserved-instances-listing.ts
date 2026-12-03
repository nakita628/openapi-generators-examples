import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PriceScheduleSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReservedInstancesListingRouter = t.router({
  getActionCreateReservedInstancesListing: t.procedure
    .input(
      z.object({
        ClientToken: z.string(),
        InstanceCount: z.int(),
        PriceSchedules: z.array(z.intersection(PriceScheduleSpecificationSchema, z.any())),
        ReservedInstancesId: z.string(),
        Action: z.literal('CreateReservedInstancesListing'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReservedInstancesListing: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateReservedInstancesListing'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
