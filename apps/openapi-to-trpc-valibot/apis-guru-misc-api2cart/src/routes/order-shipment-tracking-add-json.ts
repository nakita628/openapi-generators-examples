import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderShipmentTrackingAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentTrackingAddJsonRouter = t.router({
  postOrderShipmentTrackingAddJson: t.procedure
    .input(OrderShipmentTrackingAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ tracking_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
