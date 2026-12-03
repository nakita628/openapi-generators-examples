import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductTaxAddSchema } from '../components'

const t = initTRPC.create()

export const productTaxAddJsonRouter = t.router({
  postProductTaxAddJson: t.procedure
    .input(ProductTaxAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ tax_class_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
