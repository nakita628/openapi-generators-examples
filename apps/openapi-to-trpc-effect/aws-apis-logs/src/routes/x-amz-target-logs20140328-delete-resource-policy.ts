import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourcePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteResourcePolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourcePolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
