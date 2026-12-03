import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GameServerGroupNameOrArnSchema,
  ListGameServersOutputSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListGameServersRouter = t.router({
  postXAmzTargetGameLiftListGameServers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
