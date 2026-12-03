import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteInternationalStandingOrder4Schema,
  OBWriteInternationalStandingOrderResponse7Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const internationalStandingOrdersRouter = t.router({
  postInternationalStandingOrders: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteInternationalStandingOrder4Schema))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalStandingOrdersInternationalStandingOrderPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ InternationalStandingOrderPaymentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ InternationalStandingOrderPaymentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
