import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteInternationalStandingOrderConsent6Schema,
  OBWriteInternationalStandingOrderConsentResponse7Schema,
} from '../components'

const t = initTRPC.create()

export const internationalStandingOrderConsentsRouter = t.router({
  postInternationalStandingOrderConsents: t.procedure
    .input(OBWriteInternationalStandingOrderConsent6Schema)
    .output(OBWriteInternationalStandingOrderConsentResponse7Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalStandingOrderConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteInternationalStandingOrderConsentResponse7Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
