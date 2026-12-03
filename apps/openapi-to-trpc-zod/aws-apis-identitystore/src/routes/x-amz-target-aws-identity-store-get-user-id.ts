import { initTRPC, TRPCError } from '@trpc/server'
import { GetUserIdRequestSchema, GetUserIdResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreGetUserIdRouter = t.router({
  postXAmzTargetAWSIdentityStoreGetUserId: t.procedure
    .input(GetUserIdRequestSchema)
    .output(GetUserIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
