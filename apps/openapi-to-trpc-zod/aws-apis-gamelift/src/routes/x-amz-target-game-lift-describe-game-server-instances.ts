import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeGameServerInstancesOutputSchema,
  GameServerGroupNameOrArnSchema,
  GameServerInstanceIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerInstancesRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServerInstances: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        GameServerGroupName: z.intersection(
          GameServerGroupNameOrArnSchema,
          z
            .any()
            .meta({
              description:
                'A unique identifier for the game server group. Use either the name or ARN value.',
            }),
        ),
        InstanceIds: z
          .intersection(
            GameServerInstanceIdsSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeGameServerInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
