import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductImageAddSchema } from '../components'

const t = initTRPC.create()

export const productImageAddJsonRouter = t.router({
  postProductImageAddJson: t.procedure
    .input(ProductImageAddSchema)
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
