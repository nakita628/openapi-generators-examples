import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteDomesticConsent4Schema,
  OBWriteDomesticConsentResponse5Schema,
  OBWriteFundsConfirmationResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticPaymentConsentsRouter = t.router({
  postDomesticPaymentConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteDomesticConsent4Schema))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
