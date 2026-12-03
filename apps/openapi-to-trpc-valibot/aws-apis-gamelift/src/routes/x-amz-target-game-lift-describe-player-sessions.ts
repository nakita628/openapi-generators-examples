import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnStringModelSchema,
  DescribePlayerSessionsOutputSchema,
  NonZeroAndMaxStringSchema,
  PlayerSessionIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribePlayerSessionsRouter = t.router({
  postXAmzTargetGameLiftDescribePlayerSessions: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          GameSessionId: v.intersect([
            ArnStringModelSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique identifier for the game session to retrieve player sessions for.',
              ),
            ),
          ]),
          PlayerId: v.intersect([
            NonZeroAndMaxStringSchema,
            v.pipe(
              v.any(),
              v.description('A unique identifier for a player to retrieve player sessions for.'),
            ),
          ]),
          PlayerSessionId: v.intersect([
            PlayerSessionIdSchema,
            v.pipe(v.any(), v.description('A unique identifier for a player session to retrieve.')),
          ]),
          PlayerSessionStatusFilter: v.intersect([
            NonZeroAndMaxStringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribePlayerSessionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
