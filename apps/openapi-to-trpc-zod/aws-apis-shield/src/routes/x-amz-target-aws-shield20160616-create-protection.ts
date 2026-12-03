import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProtectionRequestSchema, CreateProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616CreateProtectionRouter = t.router({
  postXAmzTargetAWSShield20160616CreateProtection: t.procedure
    .input(CreateProtectionRequestSchema)
    .output(CreateProtectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
