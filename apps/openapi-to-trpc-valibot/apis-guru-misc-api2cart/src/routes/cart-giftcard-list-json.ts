import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCartGiftCardListSchema } from '../components'

const t = initTRPC.create()

export const cartGiftcardListJsonRouter = t.router({
  getCartGiftcardListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        store_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,code,name'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCartGiftCardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
