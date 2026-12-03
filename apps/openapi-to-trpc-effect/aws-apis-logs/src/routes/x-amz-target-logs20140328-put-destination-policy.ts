import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutDestinationPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutDestinationPolicyRouter = t.router({
  postXAmzTargetLogs20140328PutDestinationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutDestinationPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
