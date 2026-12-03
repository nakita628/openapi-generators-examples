import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteDomesticStandingOrderConsent5Schema,
  OBWriteDomesticStandingOrderConsentResponse6Schema,
} from '../components'

const t = initTRPC.create()

export const domesticStandingOrderConsentsRouter = t.router({
  postDomesticStandingOrderConsents: t.procedure
    .input(OBWriteDomesticStandingOrderConsent5Schema)
    .output(OBWriteDomesticStandingOrderConsentResponse6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticStandingOrderConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteDomesticStandingOrderConsentResponse6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
