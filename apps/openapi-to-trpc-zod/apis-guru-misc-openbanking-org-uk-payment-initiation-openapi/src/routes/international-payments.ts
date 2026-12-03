import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBWriteInternational3Schema,
  OBWriteInternationalResponse5Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const internationalPaymentsRouter = t.router({
  postInternationalPayments: t.procedure
    .input(OBWriteInternational3Schema)
    .output(OBWriteInternationalResponse5Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentsInternationalPaymentId: t.procedure
    .input(z.object({ InternationalPaymentId: z.string() }))
    .output(OBWriteInternationalResponse5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternationalPaymentsInternationalPaymentIdPaymentDetails: t.procedure
    .input(z.object({ InternationalPaymentId: z.string() }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
