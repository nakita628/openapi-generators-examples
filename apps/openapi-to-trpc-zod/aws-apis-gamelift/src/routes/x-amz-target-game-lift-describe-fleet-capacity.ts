import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetCapacityOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetCapacityRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetCapacity: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetIds: z
          .intersection(
            FleetIdOrArnListSchema,
            z
              .any()
              .meta({
                description:
                  'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
