import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFleetLocationUtilizationInputSchema,
  DescribeFleetLocationUtilizationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationUtilizationRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationUtilization: t.procedure
    .input(DescribeFleetLocationUtilizationInputSchema)
    .output(DescribeFleetLocationUtilizationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
