import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateShipmentFromQuoteRequestSchema, ShipmentSchema } from '../components'

const t = initTRPC.create()

export const shipmentRouter = t.router({
  postShipmentCreateFromShippingQuote: t.procedure
    .input(
      v.pipe(
        CreateShipmentFromQuoteRequestSchema,
        v.description('The create shipment from quote request.'),
      ),
    )
    .output(ShipmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentId: t.procedure
    .input(v.object({ shipmentId: v.string() }))
    .output(ShipmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentShipmentIdCancel: t.procedure
    .input(v.object({ shipmentId: v.string() }))
    .output(ShipmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentIdDownloadLabelFile: t.procedure
    .input(v.object({ shipmentId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
