import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productAttributeValueSetJsonRouter = t.router({
  postProductAttributeValueSetJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        attribute_id: v.optional(v.string()),
        attribute_group_id: v.optional(v.string()),
        attribute_name: v.optional(v.string()),
        value: v.optional(v.string()),
        value_id: v.optional(v.pipe(v.number(), v.integer())),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ attribute_id: v.string(), product_id: v.string(), value_id: v.string() }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
