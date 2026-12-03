import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArnStringModelSchema,
  DescribePlayerSessionsOutputSchema,
  NonZeroAndMaxStringSchema,
  PlayerSessionIdSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribePlayerSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribePlayerSessions',
    description:
      '<p>Retrieves properties for one or more player sessions. </p> <p>This action can be used in the following ways: </p> <ul> <li> <p>To retrieve a specific player session, provide the player session ID only.</p> </li> <li> <p>To retrieve all player sessions in a game session, provide the game session ID only.</p> </li> <li> <p>To retrieve all player sessions for a specific player, provide a player ID only.</p> </li> </ul> <p>To request player sessions, specify either a player session ID, game session ID, or player ID. You can filter this request by player session status. Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>PlayerSession</code> object is returned for each session that matches the request.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      GameSessionId: z
        .intersection(
          ArnStringModelSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the game session to retrieve player sessions for.',
            }),
        )
        .exactOptional(),
      PlayerId: z
        .intersection(
          NonZeroAndMaxStringSchema,
          z
            .any()
            .meta({
              description: 'A unique identifier for a player to retrieve player sessions for.',
            }),
        )
        .exactOptional(),
      PlayerSessionId: z
        .intersection(
          PlayerSessionIdSchema,
          z.any().meta({ description: 'A unique identifier for a player session to retrieve.' }),
        )
        .exactOptional(),
      PlayerSessionStatusFilter: z
        .intersection(
          NonZeroAndMaxStringSchema,
          z
            .any()
            .meta({
              description:
                '<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribePlayerSessionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
