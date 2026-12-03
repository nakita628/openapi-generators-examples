import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productManufacturerAddJsonRouter = t.router({
  postProductManufacturerAddJson: t.procedure
    .input(v.object({ product_id: v.string(), manufacturer: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ manufacturer_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
