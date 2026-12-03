import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateShipmentFromQuoteRequestSchema, ShipmentSchema } from '../components'

const t = initTRPC.create()

export const shipmentRouter = t.router({
  postShipmentCreateFromShippingQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateShipmentFromQuoteRequestSchema.annotate({
          description: 'The create shipment from quote request.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShipmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShipmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentShipmentIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShipmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentShipmentIdDownloadLabelFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shipmentId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
