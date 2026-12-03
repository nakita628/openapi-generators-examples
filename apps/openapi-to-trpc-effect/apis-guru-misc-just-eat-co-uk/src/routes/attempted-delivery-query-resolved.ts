import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttemptedDeliveryResolvedSchema } from '../components'

const t = initTRPC.create()

export const attemptedDeliveryQueryResolvedRouter = t.router({
  putAttemptedDeliveryQueryResolved: t.procedure
    .input(Schema.toStandardSchemaV1(AttemptedDeliveryResolvedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
