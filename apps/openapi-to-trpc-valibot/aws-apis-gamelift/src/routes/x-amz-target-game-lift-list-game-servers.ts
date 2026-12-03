import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GameServerGroupNameOrArnSchema,
  ListGameServersOutputSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListGameServersRouter = t.router({
  postXAmzTargetGameLiftListGameServers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
