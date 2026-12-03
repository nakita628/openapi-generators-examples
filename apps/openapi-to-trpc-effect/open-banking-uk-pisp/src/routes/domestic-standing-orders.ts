import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteDomesticStandingOrder3Schema,
  OBWriteDomesticStandingOrderResponse6Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticStandingOrdersRouter = t.router({
  postDomesticStandingOrders: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteDomesticStandingOrder3Schema))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticStandingOrdersDomesticStandingOrderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticStandingOrderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticStandingOrderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
