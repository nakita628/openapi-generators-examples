import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderShipmentTrackingAddSchema } from '../components'

const t = initTRPC.create()

export const orderShipmentTrackingAddJsonRouter = t.router({
  postOrderShipmentTrackingAddJson: t.procedure
    .input(OrderShipmentTrackingAddSchema)
    .output(
      z.object({
        result: z.object({ tracking_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
