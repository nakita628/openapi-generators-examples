import { initTRPC, TRPCError } from '@trpc/server'
import { AttemptedDeliveryResponseReceivedSchema } from '../components'

const t = initTRPC.create()

export const redeliveryRequestedRouter = t.router({
  putRedeliveryRequested: t.procedure
    .input(AttemptedDeliveryResponseReceivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
