import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeGameServerInstancesOutputSchema,
  GameServerGroupNameOrArnSchema,
  GameServerInstanceIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerInstancesRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServerInstances: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
