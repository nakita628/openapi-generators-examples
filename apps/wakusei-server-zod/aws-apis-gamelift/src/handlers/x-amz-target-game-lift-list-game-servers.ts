import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GameServerGroupNameOrArnSchema,
  ListGameServersOutputSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetGameLiftListGameServers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.ListGameServers',
    description:
      '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information on all game servers that are currently active in a specified game server group. You can opt to sort the list by game server age. Use the pagination parameters to retrieve results in a set of sequential segments. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
    successDescription: 'Success',
  })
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
              'An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.',
          }),
      ),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description:
                'Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListGameServersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
