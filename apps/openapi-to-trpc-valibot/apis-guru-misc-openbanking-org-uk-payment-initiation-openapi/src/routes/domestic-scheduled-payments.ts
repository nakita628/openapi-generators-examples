import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ DomesticScheduledPaymentId: v.string() }))
    .output(OBWriteDomesticScheduledResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails: t.procedure
    .input(v.object({ DomesticScheduledPaymentId: v.string() }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
