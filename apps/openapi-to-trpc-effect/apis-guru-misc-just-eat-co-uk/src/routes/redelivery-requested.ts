import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

const t = initTRPC.create()

export const redeliveryRequestedRouter = t.router({
  putRedeliveryRequested: t.procedure
    .input(Schema.toStandardSchemaV1(AttemptedDeliveryResponseReceivedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
