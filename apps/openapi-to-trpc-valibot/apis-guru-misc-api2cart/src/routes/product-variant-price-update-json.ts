import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductVariantPriceUpdateSchema } from '../components'

const t = initTRPC.create()

export const productVariantPriceUpdateJsonRouter = t.router({
  putProductVariantPriceUpdateJson: t.procedure
    .input(ProductVariantPriceUpdateSchema)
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
