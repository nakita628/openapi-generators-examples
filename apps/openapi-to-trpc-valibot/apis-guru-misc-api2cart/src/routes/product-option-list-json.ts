import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductOptionSchema } from '../components'

const t = initTRPC.create()

export const productOptionListJsonRouter = t.router({
  getProductOptionListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'id,name,description'),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        product_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ option: v.array(ProductOptionSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
