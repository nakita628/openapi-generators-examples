import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRetentionPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteRetentionPolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteRetentionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRetentionPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
