import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteInternational3Schema,
  OBWriteInternationalResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const internationalPaymentsRouter = t.router({
  postInternationalPayments: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteInternational3Schema))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalResponse5Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentsInternationalPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ InternationalPaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalResponse5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentsInternationalPaymentIdPaymentDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ InternationalPaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
