import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MetaSchema,
  TransactionPricingPreviewRequestSchema,
  TransactionPricingPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pricingPreviewRouter = t.router({
  postPricingPreview: t.procedure
    .input(TransactionPricingPreviewRequestSchema)
    .output(z.object({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
