import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EstimateSchema, PurchaseSchema } from '../components'

const t = initTRPC.create()

export const purchasesRouter = t.router({
  postPurchases: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          purchase: PurchaseSchema.annotate({
            description: 'Resource object representing purchase\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchasesEstimate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          estimate: EstimateSchema.annotate({
            description: 'Resource object representing estimate\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
