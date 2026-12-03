import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const productSummaryRouter = t.router({
  getProductSummarySearch: t.procedure
    .input(
      z.object({
        aspect_filter: z.string().exactOptional(),
        category_ids: z.string().exactOptional(),
        fieldgroups: z.string().exactOptional(),
        gtin: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        mpn: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(ProductSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
