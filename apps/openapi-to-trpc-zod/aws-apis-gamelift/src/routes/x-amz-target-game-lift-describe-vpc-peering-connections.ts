import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeVpcPeeringConnectionsInputSchema,
  DescribeVpcPeeringConnectionsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeVpcPeeringConnectionsRouter = t.router({
  postXAmzTargetGameLiftDescribeVpcPeeringConnections: t.procedure
    .input(DescribeVpcPeeringConnectionsInputSchema)
    .output(DescribeVpcPeeringConnectionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
