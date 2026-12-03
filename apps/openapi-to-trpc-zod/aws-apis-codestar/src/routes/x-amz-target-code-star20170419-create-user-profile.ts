import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserProfileRequestSchema, CreateUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419CreateUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419CreateUserProfile: t.procedure
    .input(CreateUserProfileRequestSchema)
    .output(CreateUserProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
