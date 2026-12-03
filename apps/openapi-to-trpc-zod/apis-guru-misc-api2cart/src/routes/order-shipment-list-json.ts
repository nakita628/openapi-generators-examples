import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseOrderShipmentListSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentListJsonRouter = t.router({
  getOrderShipmentListJson: t.procedure
    .input(
      z.object({
        order_id: z.string(),
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderShipmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
