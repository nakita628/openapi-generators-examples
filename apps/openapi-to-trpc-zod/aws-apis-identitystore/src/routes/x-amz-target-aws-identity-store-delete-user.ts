import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDeleteUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
