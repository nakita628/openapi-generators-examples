import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalScheduledConsent5Schema,
  OBWriteInternationalScheduledConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const internationalScheduledPaymentConsentsRouter = t.router({
  postInternationalScheduledPaymentConsents: t.procedure
    .input(OBWriteInternationalScheduledConsent5Schema)
    .output(OBWriteInternationalScheduledConsentResponse6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteInternationalScheduledConsentResponse6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteFundsConfirmationResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
