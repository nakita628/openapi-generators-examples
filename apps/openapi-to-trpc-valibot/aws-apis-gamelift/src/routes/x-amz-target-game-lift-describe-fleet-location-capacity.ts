import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFleetLocationCapacityInputSchema,
  DescribeFleetLocationCapacityOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationCapacityRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationCapacity: t.procedure
    .input(DescribeFleetLocationCapacityInputSchema)
    .output(DescribeFleetLocationCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
