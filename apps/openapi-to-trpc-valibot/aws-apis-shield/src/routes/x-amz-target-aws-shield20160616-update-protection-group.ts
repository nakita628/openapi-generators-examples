import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateProtectionGroupRequestSchema,
  UpdateProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateProtectionGroup: t.procedure
    .input(UpdateProtectionGroupRequestSchema)
    .output(UpdateProtectionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
