import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productOptionValueAddJsonRouter = t.router({
  postProductOptionValueAddJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        option_id: v.string(),
        option_value: v.string(),
        sort_order: v.optional(v.pipe(v.number(), v.integer()), 0),
        clear_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ option_value_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
