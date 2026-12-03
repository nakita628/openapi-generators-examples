import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEndpointInputSchema, DescribeEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEndpointRouter = t.router({
  postXAmzTargetSageMakerDescribeEndpoint: t.procedure
    .input(DescribeEndpointInputSchema)
    .output(DescribeEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
