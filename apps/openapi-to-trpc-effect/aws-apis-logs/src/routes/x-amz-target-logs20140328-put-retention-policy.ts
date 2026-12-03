import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRetentionPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutRetentionPolicyRouter = t.router({
  postXAmzTargetLogs20140328PutRetentionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutRetentionPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
