import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeFleetLocationAttributesOutputSchema,
  FleetIdOrArnSchema,
  LocationListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetLocationAttributesRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetLocationAttributes: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetId: v.intersect([
          FleetIdOrArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
            ),
          ),
        ]),
        Locations: v.optional(
          v.intersect([
            LocationListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeFleetLocationAttributesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
