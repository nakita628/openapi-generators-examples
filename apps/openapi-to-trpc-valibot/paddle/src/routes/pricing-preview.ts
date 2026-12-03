import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MetaSchema,
  TransactionPricingPreviewRequestSchema,
  TransactionPricingPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pricingPreviewRouter = t.router({
  postPricingPreview: t.procedure
    .input(TransactionPricingPreviewRequestSchema)
    .output(v.object({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
