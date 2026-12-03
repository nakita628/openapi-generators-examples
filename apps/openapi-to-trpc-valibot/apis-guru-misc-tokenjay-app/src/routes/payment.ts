import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreatePaymentRequestSchema } from '../components'

const t = initTRPC.create()

export const paymentRouter = t.router({
  postPaymentAddrequest: t.procedure.input(CreatePaymentRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPaymentStateRequestId: t.procedure.input(v.object({ requestId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
