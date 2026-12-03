import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productInfoJsonRouter = t.router({
  getProductInfoJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        params: v.optional(v.string(), 'id,name,description,price,categories_ids'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(v.boolean(), false),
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
