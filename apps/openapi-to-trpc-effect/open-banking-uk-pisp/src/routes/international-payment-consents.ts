import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalConsent5Schema,
  OBWriteInternationalConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const internationalPaymentConsentsRouter = t.router({
  postInternationalPaymentConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteInternationalConsent5Schema))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
