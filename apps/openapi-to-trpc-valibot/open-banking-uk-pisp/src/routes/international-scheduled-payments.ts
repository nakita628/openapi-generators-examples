import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OBWriteInternationalScheduled3Schema,
  OBWriteInternationalScheduledResponse6Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const internationalScheduledPaymentsRouter = t.router({
  postInternationalScheduledPayments: t.procedure
    .input(OBWriteInternationalScheduled3Schema)
    .output(OBWriteInternationalScheduledResponse6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentsInternationalScheduledPaymentId: t.procedure
    .input(v.object({ InternationalScheduledPaymentId: v.string() }))
    .output(OBWriteInternationalScheduledResponse6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails: t.procedure
    .input(v.object({ InternationalScheduledPaymentId: v.string() }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
