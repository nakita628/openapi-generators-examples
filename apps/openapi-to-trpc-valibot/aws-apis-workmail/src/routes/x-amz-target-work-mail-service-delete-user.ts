import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteUserRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
