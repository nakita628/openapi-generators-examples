import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSolutionRequestSchema, CreateSolutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateSolutionRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateSolution: t.procedure
    .input(CreateSolutionRequestSchema)
    .output(CreateSolutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
