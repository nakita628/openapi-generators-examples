import { initTRPC, TRPCError } from '@trpc/server'
import { AttemptedDeliveryResolvedSchema } from '../components'

const t = initTRPC.create()

export const attemptedDeliveryQueryResolvedRouter = t.router({
  putAttemptedDeliveryQueryResolved: t.procedure
    .input(AttemptedDeliveryResolvedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
