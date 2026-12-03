import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreatePaymentRequestSchema } from '../components'

const t = initTRPC.create()

export const paymentRouter = t.router({
  postPaymentAddrequest: t.procedure.input(CreatePaymentRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentStateRequestId: t.procedure.input(z.object({ requestId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
