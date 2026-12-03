import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EstimateSchema, PurchaseSchema } from '../components'

const t = initTRPC.create()

export const purchasesRouter = t.router({
  postPurchases: t.procedure
    .output(
      z
        .object({
          purchase: PurchaseSchema.meta({ description: 'Resource object representing purchase\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchasesEstimate: t.procedure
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
