import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeFleetEventsOutputSchema, FleetIdOrArnSchema, TimestampSchema } from '../components'

export const postXAmzTargetGameLiftDescribeFleetEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeFleetEvents',
    description:
      '<p>Retrieves entries from a fleet\'s event log. Fleet events are initiated by changes in status, such as during fleet creation and termination, changes in capacity, etc. If a fleet has multiple locations, events are also initiated by changes to status and capacity in remote locations. </p> <p>You can specify a time range to limit the result set. Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a collection of event log entries matching the request are returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
