import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateIndexRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateIndex: t.procedure
    .input(UpdateIndexRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
