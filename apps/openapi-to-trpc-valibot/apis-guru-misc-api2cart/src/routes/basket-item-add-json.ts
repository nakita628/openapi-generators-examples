import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const basketItemAddJsonRouter = t.router({
  postBasketItemAddJson: t.procedure
    .input(
      v.object({
        customer_id: v.string(),
        product_id: v.string(),
        variant_id: v.optional(v.string()),
        quantity: v.optional(v.number(), 0),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ added: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
