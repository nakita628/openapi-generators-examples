import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserRequestSchema, DeleteUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteUserRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteUser: t.procedure
    .input(DeleteUserRequestSchema)
    .output(DeleteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
