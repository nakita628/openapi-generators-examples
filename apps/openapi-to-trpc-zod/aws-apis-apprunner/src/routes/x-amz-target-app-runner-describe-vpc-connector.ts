import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeVpcConnectorRequestSchema,
  DescribeVpcConnectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeVpcConnectorRouter = t.router({
  postXAmzTargetAppRunnerDescribeVpcConnector: t.procedure
    .input(DescribeVpcConnectorRequestSchema)
    .output(DescribeVpcConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
