import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetEventsOutputSchema, FleetIdOrArnSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetEventsRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetEvents: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetId: v.intersect([
          FleetIdOrArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
            ),
          ),
        ]),
        StartTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
              ),
            ),
          ]),
        ),
        EndTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeFleetEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
