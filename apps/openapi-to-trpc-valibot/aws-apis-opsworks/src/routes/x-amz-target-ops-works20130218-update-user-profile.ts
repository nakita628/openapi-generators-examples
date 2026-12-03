import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateUserProfileRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateUserProfile: t.procedure
    .input(UpdateUserProfileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
