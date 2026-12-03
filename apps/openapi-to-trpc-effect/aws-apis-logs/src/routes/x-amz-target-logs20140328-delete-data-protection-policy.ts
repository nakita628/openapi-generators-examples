import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDataProtectionPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteDataProtectionPolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteDataProtectionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataProtectionPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
