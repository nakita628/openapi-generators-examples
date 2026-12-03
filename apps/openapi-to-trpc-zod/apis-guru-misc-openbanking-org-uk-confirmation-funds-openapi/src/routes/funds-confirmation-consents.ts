import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ ConsentId: z.string() }))
    .output(OBFundsConfirmationConsentResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFundsConfirmationConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
