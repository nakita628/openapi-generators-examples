import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDataProtectionPolicyRequestSchema,
  GetDataProtectionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetDataProtectionPolicyRouter = t.router({
  postXAmzTargetLogs20140328GetDataProtectionPolicy: t.procedure
    .input(GetDataProtectionPolicyRequestSchema)
    .output(GetDataProtectionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
