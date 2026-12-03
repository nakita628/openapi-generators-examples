import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeInstancesOutputSchema,
  FleetIdOrArnSchema,
  InstanceIdSchema,
  LocationStringModelSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeInstancesRouter = t.router({
  postXAmzTargetGameLiftDescribeInstances: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FleetId: v.intersect([
          FleetIdOrArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
            ),
          ),
        ]),
        InstanceId: v.optional(
          v.intersect([
            InstanceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
              ),
            ),
          ]),
        ),
        Location: v.optional(
          v.intersect([
            LocationStringModelSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
