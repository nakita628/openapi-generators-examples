import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const paymentmethodRouter = t.router({
  getPaymentmethod: t.procedure.output(z.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentmethodPaymentMethodNumber: t.procedure
    .input(z.object({ paymentMethodNumber: z.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentmethodPaymentMethodNumber: t.procedure
    .input(z.object({ paymentMethodNumber: z.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
