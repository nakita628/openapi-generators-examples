import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCartCatalogPriceRulesListSchema } from '../components'

const t = initTRPC.create()

export const cartCatalogPriceRulesListJsonRouter = t.router({
  getCartCatalogPriceRulesListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        ids: v.optional(v.string()),
        params: v.optional(v.string(), 'id,name,description'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCartCatalogPriceRulesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
