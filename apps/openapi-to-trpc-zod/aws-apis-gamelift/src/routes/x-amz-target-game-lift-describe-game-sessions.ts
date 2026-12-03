import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AliasIdOrArnSchema,
  ArnStringModelSchema,
  DescribeGameSessionsOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionsRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
