import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderShipmentAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentAddJsonRouter = t.router({
  postOrderShipmentAddJson: t.procedure
    .input(OrderShipmentAddSchema)
    .output(
      z.object({
        result: z.object({ shipment_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
