import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EstimateSchema } from '../components'

const t = initTRPC.create()

export const estimatesRouter = t.router({
  postEstimatesCreateSubscriptionForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesPaymentSchedules: t.procedure
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesCreateInvoiceForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesGiftSubscriptionForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEstimatesUpdateSubscriptionForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          estimate: v.pipe(
            EstimateSchema,
            v.description('Resource object representing estimate\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
