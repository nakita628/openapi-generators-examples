import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productOptionValueAssignJsonRouter = t.router({
  postProductOptionValueAssignJson: t.procedure
    .input(
      v.object({
        product_option_id: v.pipe(v.number(), v.integer()),
        option_value_id: v.pipe(v.number(), v.integer()),
        clear_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product_option_value_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
