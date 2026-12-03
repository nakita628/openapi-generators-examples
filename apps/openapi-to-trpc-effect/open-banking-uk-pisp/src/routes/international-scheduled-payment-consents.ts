import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalScheduledConsent5Schema,
  OBWriteInternationalScheduledConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const internationalScheduledPaymentConsentsRouter = t.router({
  postInternationalScheduledPaymentConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsent5Schema))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
