import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductVariantAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantAddJsonRouter = t.router({
  postProductVariantAddJson: t.procedure
    .input(ProductVariantAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product_variant_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
