import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductVariantPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantPriceAddJsonRouter = t.router({
  postProductVariantPriceAddJson: t.procedure
    .input(ProductVariantPriceAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
