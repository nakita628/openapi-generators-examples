import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteUserProfile: t.procedure
    .input(DeleteUserProfileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
