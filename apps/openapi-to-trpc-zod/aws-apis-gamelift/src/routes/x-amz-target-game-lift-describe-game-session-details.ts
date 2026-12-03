import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AliasIdOrArnSchema,
  ArnStringModelSchema,
  DescribeGameSessionDetailsOutputSchema,
  FleetIdOrArnSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionDetailsRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionDetails: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
