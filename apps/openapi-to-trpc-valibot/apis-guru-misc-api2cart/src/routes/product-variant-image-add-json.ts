import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductVariantImageAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantImageAddJsonRouter = t.router({
  postProductVariantImageAddJson: t.procedure
    .input(ProductVariantImageAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
