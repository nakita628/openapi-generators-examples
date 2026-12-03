import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteUserProfileRouter = t.router({
  postXAmzTargetSageMakerDeleteUserProfile: t.procedure
    .input(DeleteUserProfileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
