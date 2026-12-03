import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MetaSchema,
  TransactionPricingPreviewRequestSchema,
  TransactionPricingPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pricingPreviewRouter = t.router({
  postPricingPreview: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionPricingPreviewRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
