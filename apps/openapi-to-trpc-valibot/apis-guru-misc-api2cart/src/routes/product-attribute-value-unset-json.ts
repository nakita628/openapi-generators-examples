import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productAttributeValueUnsetJsonRouter = t.router({
  postProductAttributeValueUnsetJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        attribute_id: v.string(),
        store_id: v.optional(v.string()),
        include_default: v.optional(v.boolean(), false),
        reindex: v.optional(v.boolean(), true),
        clear_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ success: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
