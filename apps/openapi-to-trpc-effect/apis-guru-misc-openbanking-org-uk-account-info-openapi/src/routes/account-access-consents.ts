import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadConsent1Schema, OBReadConsentResponse1Schema } from '../components'

const t = initTRPC.create()

export const accountAccessConsentsRouter = t.router({
  postAccountAccessConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBReadConsent1Schema))
    .output(Schema.toStandardSchemaV1(OBReadConsentResponse1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccessConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBReadConsentResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccessConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
