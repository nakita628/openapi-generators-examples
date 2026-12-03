import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteDomesticScheduled2Schema,
  OBWriteDomesticScheduledResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const domesticScheduledPaymentsRouter = t.router({
  postDomesticScheduledPayments: t.procedure
    .input(OBWriteDomesticScheduled2Schema)
    .output(OBWriteDomesticScheduledResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentId: t.procedure
    .input(z.object({ DomesticScheduledPaymentId: z.string() }))
    .output(OBWriteDomesticScheduledResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails: t.procedure
    .input(z.object({ DomesticScheduledPaymentId: z.string() }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
