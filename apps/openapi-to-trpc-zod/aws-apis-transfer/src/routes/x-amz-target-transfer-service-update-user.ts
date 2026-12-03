import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserRequestSchema, UpdateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateUserRouter = t.router({
  postXAmzTargetTransferServiceUpdateUser: t.procedure
    .input(UpdateUserRequestSchema)
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
