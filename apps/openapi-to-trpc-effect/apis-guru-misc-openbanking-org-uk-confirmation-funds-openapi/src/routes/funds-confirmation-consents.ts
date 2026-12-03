import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBFundsConfirmationConsent1Schema,
  OBFundsConfirmationConsentResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const fundsConfirmationConsentsRouter = t.router({
  postFundsConfirmationConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBFundsConfirmationConsent1Schema))
    .output(Schema.toStandardSchemaV1(OBFundsConfirmationConsentResponse1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFundsConfirmationConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBFundsConfirmationConsentResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFundsConfirmationConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
