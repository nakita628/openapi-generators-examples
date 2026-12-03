import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSolutionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteSolutionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteSolution: t.procedure
    .input(DeleteSolutionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
