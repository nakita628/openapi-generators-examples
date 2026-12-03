import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OBReadConsent1Schema, OBReadConsentResponse1Schema } from '../components'

const t = initTRPC.create()

export const accountAccessConsentsRouter = t.router({
  postAccountAccessConsents: t.procedure
    .input(OBReadConsent1Schema)
    .output(OBReadConsentResponse1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAccessConsentsConsentId: t.procedure
    .input(v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }))
    .output(OBReadConsentResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountAccessConsentsConsentId: t.procedure
    .input(v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
