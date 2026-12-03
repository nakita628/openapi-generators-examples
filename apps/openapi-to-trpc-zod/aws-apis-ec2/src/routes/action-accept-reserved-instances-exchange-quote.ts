import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReservationIdSchema, TargetConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionAcceptReservedInstancesExchangeQuoteRouter = t.router({
  getActionAcceptReservedInstancesExchangeQuote: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ReservedInstanceId: z.array(z.intersection(ReservationIdSchema, z.any())),
        TargetConfiguration: z
          .array(z.intersection(TargetConfigurationRequestSchema, z.any()))
          .exactOptional(),
        Action: z.literal('AcceptReservedInstancesExchangeQuote'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAcceptReservedInstancesExchangeQuote: t.procedure
    .input(
      z.object({
        Action: z.literal('AcceptReservedInstancesExchangeQuote'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
