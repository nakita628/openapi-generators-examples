import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternationalConsent5Schema,
  OBWriteInternationalConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const internationalPaymentConsentsRouter = t.router({
  postInternationalPaymentConsents: t.procedure
    .input(OBWriteInternationalConsent5Schema)
    .output(OBWriteInternationalConsentResponse6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentConsentsConsentId: t.procedure
    .input(v.object({ ConsentId: v.string() }))
    .output(OBWriteInternationalConsentResponse6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentConsentsConsentIdFundsConfirmation: t.procedure
    .input(v.object({ ConsentId: v.string() }))
    .output(OBWriteFundsConfirmationResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
