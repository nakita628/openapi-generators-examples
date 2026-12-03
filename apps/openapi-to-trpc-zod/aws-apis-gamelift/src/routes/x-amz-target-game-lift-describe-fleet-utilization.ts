import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetUtilizationOutputSchema, FleetIdOrArnListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetUtilizationRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetUtilization: t.procedure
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
                  'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetUtilizationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
