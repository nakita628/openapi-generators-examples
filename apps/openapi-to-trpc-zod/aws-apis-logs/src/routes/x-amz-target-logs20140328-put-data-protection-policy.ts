import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutDataProtectionPolicyRequestSchema,
  PutDataProtectionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutDataProtectionPolicyRouter = t.router({
  postXAmzTargetLogs20140328PutDataProtectionPolicy: t.procedure
    .input(PutDataProtectionPolicyRequestSchema)
    .output(PutDataProtectionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
