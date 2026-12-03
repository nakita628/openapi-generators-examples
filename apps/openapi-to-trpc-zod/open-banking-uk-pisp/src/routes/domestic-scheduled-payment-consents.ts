import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteDomesticScheduledConsent4Schema,
  OBWriteDomesticScheduledConsentResponse5Schema,
} from '../components'

const t = initTRPC.create()

export const domesticScheduledPaymentConsentsRouter = t.router({
  postDomesticScheduledPaymentConsents: t.procedure
    .input(OBWriteDomesticScheduledConsent4Schema)
    .output(OBWriteDomesticScheduledConsentResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteDomesticScheduledConsentResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
