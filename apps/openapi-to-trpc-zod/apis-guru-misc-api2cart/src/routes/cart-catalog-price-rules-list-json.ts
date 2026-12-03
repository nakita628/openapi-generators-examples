import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCartCatalogPriceRulesListSchema } from '../components'

const t = initTRPC.create()

export const cartCatalogPriceRulesListJsonRouter = t.router({
  getCartCatalogPriceRulesListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        ids: z.string().exactOptional(),
        params: z.string().default('id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartCatalogPriceRulesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
