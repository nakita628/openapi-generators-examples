import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeInstancesOutputSchema,
  FleetIdOrArnSchema,
  InstanceIdSchema,
  LocationStringModelSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeInstances',
    description:
      '<p>Retrieves information about a fleet\'s instances, including instance IDs, connection data, and status. </p> <p>This operation can be used in the following ways:</p> <ul> <li> <p>To get information on all instances that are deployed to a fleet\'s home Region, provide the fleet ID.</p> </li> <li> <p>To get information on all instances that are deployed to a fleet\'s remote location, provide the fleet ID and location name.</p> </li> <li> <p>To get information on a specific instance in a fleet, provide the fleet ID and instance ID.</p> </li> </ul> <p>Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, an <code>Instance</code> object is returned for each requested instance. Instances are not returned in any particular order. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-remote-access.html">Remotely Access Fleet Instances</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html">Debug Fleet Issues</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
