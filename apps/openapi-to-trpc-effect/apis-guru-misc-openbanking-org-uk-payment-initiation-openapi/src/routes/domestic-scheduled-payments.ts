import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteDomesticScheduled2Schema,
  OBWriteDomesticScheduledResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticScheduledPaymentsRouter = t.router({
  postDomesticScheduledPayments: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteDomesticScheduled2Schema))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticScheduledPaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
