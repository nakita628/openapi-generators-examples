import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeGameServerInstancesOutputSchema,
  GameServerGroupNameOrArnSchema,
  GameServerInstanceIdsSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeGameServerInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeGameServerInstances',
    description:
      '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves status information about the Amazon EC2 instances associated with a Amazon GameLift FleetIQ game server group. Use this operation to detect when instances are active or not available to host new game servers.</p> <p>To request status for all instances in the game server group, provide a game server group ID only. To request status for specific instances, provide the game server group ID and one or more instance IDs. Use the pagination parameters to retrieve results in sequential segments. If successful, a collection of <code>GameServerInstance</code> objects is returned. </p> <p>This operation is not designed to be called with every game server claim request; this practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, cache the results and refresh your cache no more than once every 10 seconds.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      GameServerGroupName: v.intersect([
        GameServerGroupNameOrArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the game server group. Use either the name or ARN value.',
          ),
        ),
      ]),
      InstanceIds: v.optional(
        v.intersect([
          GameServerInstanceIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeGameServerInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
