import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetEventsOutputSchema, FleetIdOrArnSchema, TimestampSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetEventsRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetEvents: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetId: z.intersection(
          FleetIdOrArnSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
            }),
        ),
        StartTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
              }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
