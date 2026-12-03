import { initTRPC, TRPCError } from '@trpc/server'
import { PutPermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutPermissionRouter = t.router({
  postXAmzTargetAWSEventsPutPermission: t.procedure
    .input(PutPermissionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
