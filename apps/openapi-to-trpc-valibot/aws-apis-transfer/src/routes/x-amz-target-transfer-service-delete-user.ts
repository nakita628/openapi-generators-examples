import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteUserRouter = t.router({
  postXAmzTargetTransferServiceDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
