import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EstimateSchema, PurchaseSchema } from '../components'

const t = initTRPC.create()

export const purchasesRouter = t.router({
  postPurchases: t.procedure
    .output(
      v.pipe(
        v.object({
          purchase: v.pipe(
            PurchaseSchema,
            v.description('Resource object representing purchase\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchasesEstimate: t.procedure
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
