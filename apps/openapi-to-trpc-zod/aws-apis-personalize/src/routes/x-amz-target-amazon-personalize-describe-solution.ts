import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSolutionRequestSchema, DescribeSolutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeSolutionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeSolution: t.procedure
    .input(DescribeSolutionRequestSchema)
    .output(DescribeSolutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
