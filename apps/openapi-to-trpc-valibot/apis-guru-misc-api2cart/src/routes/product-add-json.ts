import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductAddSchema } from '../components'

const t = initTRPC.create()

export const productAddJsonRouter = t.router({
  postProductAddJson: t.procedure
    .input(ProductAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
