import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productOptionAssignJsonRouter = t.router({
  postProductOptionAssignJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        option_id: v.string(),
        required: v.optional(v.boolean(), false),
        sort_order: v.optional(v.pipe(v.number(), v.integer()), 0),
        option_values: v.optional(v.string()),
        clear_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product_option_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
