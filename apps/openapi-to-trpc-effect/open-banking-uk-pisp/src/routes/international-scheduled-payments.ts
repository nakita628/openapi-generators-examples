import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteInternationalScheduled3Schema,
  OBWriteInternationalScheduledResponse6Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const internationalScheduledPaymentsRouter = t.router({
  postInternationalScheduledPayments: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteInternationalScheduled3Schema))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentsInternationalScheduledPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ InternationalScheduledPaymentId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ InternationalScheduledPaymentId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
