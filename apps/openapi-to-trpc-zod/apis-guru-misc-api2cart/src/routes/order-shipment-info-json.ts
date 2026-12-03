import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseOrderShipmentListSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentInfoJsonRouter = t.router({
  getOrderShipmentInfoJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        order_id: z.string(),
        start: z.int().default(0).exactOptional(),
        params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderShipmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
