import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productVariantListJsonRouter = t.router({
  getProductVariantListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'id,name,description,price'),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        category_id: v.optional(v.string()),
        product_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ variant: v.array(ProductSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
