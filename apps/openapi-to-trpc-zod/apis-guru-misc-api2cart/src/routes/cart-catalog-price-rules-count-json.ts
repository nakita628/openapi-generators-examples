import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartCatalogPriceRulesCountJsonRouter = t.router({
  getCartCatalogPriceRulesCountJson: t.procedure
    .output(
      z.object({
        result: z.object({ catalog_price_rules_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
