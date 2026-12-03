import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseOrderTransactionListSchema } from '../components'

const t = initTRPC.create()

export const orderTransactionListJsonRouter = t.router({
  getOrderTransactionListJson: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        order_ids: v.string(),
        store_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,order_id,amount,description'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(ModelResponseOrderTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
