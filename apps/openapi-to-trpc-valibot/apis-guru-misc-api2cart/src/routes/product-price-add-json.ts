import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productPriceAddJsonRouter = t.router({
  postProductPriceAddJson: t.procedure
    .input(ProductPriceAddSchema)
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
