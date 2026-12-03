import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteDomesticScheduledConsent4Schema,
  OBWriteDomesticScheduledConsentResponse5Schema,
} from '../components'

const t = initTRPC.create()

export const domesticScheduledPaymentConsentsRouter = t.router({
  postDomesticScheduledPaymentConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsent4Schema))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
