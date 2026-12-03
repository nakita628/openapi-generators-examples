import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseOrderAbandonedListSchema } from '../components'

const t = initTRPC.create()

export const orderAbandonedListJsonRouter = t.router({
  getOrderAbandonedListJson: t.procedure
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        skip_empty_email: z.boolean().default(false).exactOptional(),
        store_id: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
        count: z.int().default(10).exactOptional(),
        start: z.int().default(0).exactOptional(),
        params: z.string().default('customer,totals,items').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderAbandonedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
