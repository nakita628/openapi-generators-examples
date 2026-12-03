import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productVariantImageDeleteJsonRouter = t.router({
  deleteProductVariantImageDeleteJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        product_variant_id: v.pipe(v.number(), v.integer()),
        id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
