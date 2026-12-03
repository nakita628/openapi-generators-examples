import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReservationIdSchema, TargetConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionGetReservedInstancesExchangeQuoteRouter = t.router({
  getActionGetReservedInstancesExchangeQuote: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ReservedInstanceId: v.array(v.intersect([ReservationIdSchema, v.any()])),
        TargetConfiguration: v.optional(
          v.array(v.intersect([TargetConfigurationRequestSchema, v.any()])),
        ),
        Action: v.literal('GetReservedInstancesExchangeQuote'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetReservedInstancesExchangeQuote: t.procedure
    .input(
      v.object({
        Action: v.literal('GetReservedInstancesExchangeQuote'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
