import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateProfileRequestSchema, UpdateProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateProfileRouter = t.router({
  postXAmzTargetTransferServiceUpdateProfile: t.procedure
    .input(UpdateProfileRequestSchema)
    .output(UpdateProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
