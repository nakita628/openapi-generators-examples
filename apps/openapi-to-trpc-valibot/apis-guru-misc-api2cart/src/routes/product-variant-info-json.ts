import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantInfoJsonRouter = t.router({
  getProductVariantInfoJson: t.procedure
    .input(
      v.object({
        params: v.optional(v.string(), 'id,name,description,price'),
        exclude: v.optional(v.string()),
        id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: ProductSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
