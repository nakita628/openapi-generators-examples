import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadScheduledPayment3Schema } from '../components'

const t = initTRPC.create()

export const scheduledPaymentsRouter = t.router({
  getScheduledPayments: t.procedure.output(OBReadScheduledPayment3Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
