import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AliasIdOrArnSchema,
  ArnStringModelSchema,
  DescribeGameSessionDetailsOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeGameSessionDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeGameSessionDetails',
    description:
      '<p>Retrieves additional game session properties, including the game session protection policy in force, a set of one or more game sessions in a specific fleet location. You can optionally filter the results by current game session status.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To retrieve details for all game sessions that are currently running on all locations in a fleet, provide a fleet or alias ID, with an optional status filter. This approach returns details from the fleet\'s home Region and all remote locations.</p> </li> <li> <p>To retrieve details for all game sessions that are currently running on a specific fleet location, provide a fleet or alias ID and a location name, with optional status filter. The location can be the fleet\'s home Region or any remote location.</p> </li> <li> <p>To retrieve details for a specific game session, provide the game session ID. This approach looks for the game session ID in all fleets that reside in the Amazon Web Services Region defined in the request.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>GameSessionDetail</code> object is returned for each game session that matches the request.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-find">Find a game session</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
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
                'A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.',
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
                'A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.',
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
                "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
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
                'Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeGameSessionDetailsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
