import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productOptionValueUpdateJsonRouter = t.router({
  putProductOptionValueUpdateJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        option_id: v.string(),
        option_value_id: v.pipe(v.number(), v.integer()),
        option_value: v.string(),
        price: v.optional(v.number()),
        quantity: v.optional(v.number()),
        clear_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
