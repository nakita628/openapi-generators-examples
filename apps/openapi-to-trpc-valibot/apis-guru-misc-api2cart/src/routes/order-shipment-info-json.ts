import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseOrderShipmentListSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentInfoJsonRouter = t.router({
  getOrderShipmentInfoJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        order_id: v.string(),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        params: v.optional(v.string(), 'id,order_id,items,tracking_numbers'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(ModelResponseOrderShipmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
