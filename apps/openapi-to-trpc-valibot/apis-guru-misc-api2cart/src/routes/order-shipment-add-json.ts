import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderShipmentAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentAddJsonRouter = t.router({
  postOrderShipmentAddJson: t.procedure
    .input(OrderShipmentAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ shipment_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
