import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productCurrencyAddJsonRouter = t.router({
  postProductCurrencyAddJson: t.procedure
    .input(
      v.object({
        iso3: v.string(),
        rate: v.number(),
        name: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
        symbol_left: v.optional(v.string()),
        symbol_right: v.optional(v.string()),
        default: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ currency_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
