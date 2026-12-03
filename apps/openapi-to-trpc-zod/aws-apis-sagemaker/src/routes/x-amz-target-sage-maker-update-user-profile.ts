import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserProfileRequestSchema, UpdateUserProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateUserProfileRouter = t.router({
  postXAmzTargetSageMakerUpdateUserProfile: t.procedure
    .input(UpdateUserProfileRequestSchema)
    .output(UpdateUserProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
