import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeFleetLocationAttributesOutputSchema,
  FleetIdOrArnSchema,
  LocationListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationAttributesRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationAttributes: t.procedure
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
                'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
            }),
        ),
        Locations: z
          .intersection(
            LocationListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetLocationAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
