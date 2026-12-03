import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProtectionRequestSchema, DeleteProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DeleteProtectionRouter = t.router({
  postXAmzTargetAWSShield20160616DeleteProtection: t.procedure
    .input(DeleteProtectionRequestSchema)
    .output(DeleteProtectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
