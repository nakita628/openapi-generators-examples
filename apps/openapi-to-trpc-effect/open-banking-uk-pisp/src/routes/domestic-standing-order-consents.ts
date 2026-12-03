import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteDomesticStandingOrderConsent5Schema,
  OBWriteDomesticStandingOrderConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const domesticStandingOrderConsentsRouter = t.router({
  postDomesticStandingOrderConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsent5Schema))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticStandingOrderConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
