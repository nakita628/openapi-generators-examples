import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteDomestic2Schema,
  OBWriteDomesticResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticPaymentsRouter = t.router({
  postDomesticPayments: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteDomestic2Schema))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticResponse5Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentsDomesticPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticPaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticResponse5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentsDomesticPaymentIdPaymentDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticPaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
