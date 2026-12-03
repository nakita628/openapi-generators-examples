import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseOrderTransactionListSchema } from '../components'

const t = initTRPC.create()

export const orderTransactionListJsonRouter = t.router({
  getOrderTransactionListJson: t.procedure
    .input(
      z.object({
        count: z.int().default(10).exactOptional(),
        order_ids: z.string(),
        store_id: z.string().exactOptional(),
        params: z.string().default('id,order_id,amount,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
