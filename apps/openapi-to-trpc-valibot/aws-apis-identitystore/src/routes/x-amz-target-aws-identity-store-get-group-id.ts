import { initTRPC, TRPCError } from '@trpc/server'
import { GetGroupIdRequestSchema, GetGroupIdResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreGetGroupIdRouter = t.router({
  postXAmzTargetAWSIdentityStoreGetGroupId: t.procedure
    .input(GetGroupIdRequestSchema)
    .output(GetGroupIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
