import { initTRPC, TRPCError } from '@trpc/server'
import { CreateUserProfileRequestSchema, CreateUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateUserProfile: t.procedure
    .input(CreateUserProfileRequestSchema)
    .output(CreateUserProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
