import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutSubscriptionFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutSubscriptionFilterRouter = t.router({
  postXAmzTargetLogs20140328PutSubscriptionFilter: t.procedure
    .input(Schema.toStandardSchemaV1(PutSubscriptionFilterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
