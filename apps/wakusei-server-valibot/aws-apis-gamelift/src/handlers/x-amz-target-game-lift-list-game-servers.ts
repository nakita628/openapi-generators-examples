import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      GameServerGroupName: v.intersect([
        GameServerGroupNameOrArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.',
          ),
        ),
      ]),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListGameServersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
