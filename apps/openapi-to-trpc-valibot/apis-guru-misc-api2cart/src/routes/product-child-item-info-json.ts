import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChildSchema } from '../components'

const t = initTRPC.create()

export const productChildItemInfoJsonRouter = t.router({
  getProductChildItemInfoJson: t.procedure
    .input(
      v.object({
        params: v.optional(v.string(), 'force_all'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        product_id: v.string(),
        id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: ChildSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
