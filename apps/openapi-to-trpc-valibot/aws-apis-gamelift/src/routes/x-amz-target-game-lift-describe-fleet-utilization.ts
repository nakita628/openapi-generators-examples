import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetUtilizationOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetUtilizationRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetUtilization: t.procedure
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
                'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeFleetUtilizationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
