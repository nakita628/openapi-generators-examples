import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const productSummaryRouter = t.router({
  getProductSummarySearch: t.procedure
    .input(
      v.partial(
        v.object({
          aspect_filter: v.string(),
          category_ids: v.string(),
          fieldgroups: v.string(),
          gtin: v.string(),
          limit: v.string(),
          mpn: v.string(),
          offset: v.string(),
          q: v.string(),
        }),
      ),
    )
    .output(ProductSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
