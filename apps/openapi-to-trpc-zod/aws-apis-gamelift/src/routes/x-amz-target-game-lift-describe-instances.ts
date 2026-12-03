import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetId: z.intersection(
          FleetIdOrArnSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
            }),
        ),
        InstanceId: z
          .intersection(
            InstanceIdSchema,
            z
              .any()
              .meta({
                description:
                  'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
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
                  'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
