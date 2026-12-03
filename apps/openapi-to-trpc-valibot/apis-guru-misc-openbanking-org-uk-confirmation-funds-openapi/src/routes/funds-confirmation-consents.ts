import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OBFundsConfirmationConsent1Schema,
  OBFundsConfirmationConsentResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const fundsConfirmationConsentsRouter = t.router({
  postFundsConfirmationConsents: t.procedure
    .input(OBFundsConfirmationConsent1Schema)
    .output(OBFundsConfirmationConsentResponse1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFundsConfirmationConsentsConsentId: t.procedure
    .input(v.object({ ConsentId: v.string() }))
    .output(OBFundsConfirmationConsentResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFundsConfirmationConsentsConsentId: t.procedure
    .input(v.object({ ConsentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
