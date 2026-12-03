import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteUserRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
