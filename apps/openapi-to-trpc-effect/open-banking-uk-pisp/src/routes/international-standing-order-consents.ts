import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBWriteInternationalStandingOrderConsent6Schema,
  OBWriteInternationalStandingOrderConsentResponse7Schema,
} from '../components'

const t = initTRPC.create()

export const internationalStandingOrderConsentsRouter = t.router({
  postInternationalStandingOrderConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsent6Schema))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalStandingOrderConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
