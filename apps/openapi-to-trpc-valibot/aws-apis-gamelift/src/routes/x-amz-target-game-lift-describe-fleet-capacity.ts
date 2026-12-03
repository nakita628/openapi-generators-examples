import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetCapacityOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetCapacityRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetCapacity: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          FleetIds: v.intersect([
            FleetIdOrArnListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeFleetCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
