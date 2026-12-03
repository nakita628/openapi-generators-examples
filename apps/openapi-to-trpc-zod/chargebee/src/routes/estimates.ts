import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EstimateSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  postEstimatesCreateSubscriptionForItems: t.procedure
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesPaymentSchedules: t.procedure
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesCreateInvoiceForItems: t.procedure
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesGiftSubscriptionForItems: t.procedure
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesUpdateSubscriptionForItems: t.procedure
    .output(
      z
        .object({
          estimate: EstimateSchema.meta({ description: 'Resource object representing estimate\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
