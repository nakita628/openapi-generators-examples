import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserProfileRequestSchema, CreateUserProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateUserProfileRouter = t.router({
  postXAmzTargetSageMakerCreateUserProfile: t.procedure
    .input(CreateUserProfileRequestSchema)
    .output(CreateUserProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
