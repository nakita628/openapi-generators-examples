import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseOrderShipmentListSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentListJsonRouter = t.router({
  getOrderShipmentListJson: t.procedure
    .input(
      v.object({
        order_id: v.string(),
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'id,order_id,items,tracking_numbers'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(ModelResponseOrderShipmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
