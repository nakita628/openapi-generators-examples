import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AliasIdOrArnSchema,
  ArnStringModelSchema,
  DescribeGameSessionsOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeGameSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeGameSessions',
    description:
      '<p>Retrieves a set of one or more game sessions in a specific fleet location. You can optionally filter the results by current game session status.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To retrieve all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID, with an optional status filter. This approach returns all game sessions in the fleet\'s home Region and all remote locations.</p> </li> <li> <p>To retrieve all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name, with optional status filter. The location can be the fleet\'s home Region or any remote location.</p> </li> <li> <p>To retrieve a specific game session, provide the game session ID. This approach looks for the game session ID in all fleets that reside in the Amazon Web Services Region defined in the request.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>GameSession</code> object is returned for each game session that matches the request.</p> <p>This operation is not designed to be continually called to track game session status. This practice can cause you to exceed your API limit, which results in errors. Instead, you must configure an Amazon Simple Notification Service (SNS) topic to receive notifications from FlexMatch or queues. Continuously polling with <code>DescribeGameSessions</code> should only be used for games in development with low game session usage. </p> <p> <i>Available in Amazon GameLift Local.</i> </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-find">Find a game session</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FleetId: z
        .intersection(
          FleetIdOrArnSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ',
            }),
        )
        .exactOptional(),
      GameSessionId: z
        .intersection(
          ArnStringModelSchema,
          z.any().meta({ description: 'A unique identifier for the game session to retrieve. ' }),
        )
        .exactOptional(),
      AliasId: z
        .intersection(
          AliasIdOrArnSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.',
            }),
        )
        .exactOptional(),
      Location: z
        .intersection(
          LocationStringModelSchema,
          z
            .any()
            .meta({
              description:
                "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
            }),
        )
        .exactOptional(),
      StatusFilter: z
        .intersection(
          NonZeroAndMaxStringSchema,
          z
            .any()
            .meta({
              description:
                'Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeGameSessionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
