import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateShipmentFromQuoteRequestSchema, ShipmentSchema } from '../components'

const t = initTRPC.create()

export const shipmentRouter = t.router({
  postShipmentCreateFromShippingQuote: t.procedure
    .input(
      CreateShipmentFromQuoteRequestSchema.meta({
        description: 'The create shipment from quote request.',
      }),
    )
    .output(ShipmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentId: t.procedure
    .input(z.object({ shipmentId: z.string() }))
    .output(ShipmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentShipmentIdCancel: t.procedure
    .input(z.object({ shipmentId: z.string() }))
    .output(ShipmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentIdDownloadLabelFile: t.procedure
    .input(z.object({ shipmentId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
