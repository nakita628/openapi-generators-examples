import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadScheduledPayment3Schema } from '../components'

const t = initTRPC.create()

export const scheduledPaymentsRouter = t.router({
  getScheduledPayments: t.procedure
    .output(Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
