import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartCatalogPriceRulesCountJsonRouter = t.router({
  getCartCatalogPriceRulesCountJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ catalog_price_rules_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
