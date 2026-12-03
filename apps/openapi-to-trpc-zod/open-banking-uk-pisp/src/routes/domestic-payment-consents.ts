import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteDomesticConsent4Schema,
  OBWriteDomesticConsentResponse5Schema,
  OBWriteFundsConfirmationResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticPaymentConsentsRouter = t.router({
  postDomesticPaymentConsents: t.procedure
    .input(OBWriteDomesticConsent4Schema)
    .output(OBWriteDomesticConsentResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteDomesticConsentResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteFundsConfirmationResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
