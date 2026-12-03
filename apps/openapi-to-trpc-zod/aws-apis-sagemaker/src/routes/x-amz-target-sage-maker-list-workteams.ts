import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListWorkteamsResponseSchema,
  ListWorkteamsSortByOptionsSchema,
  SortOrderSchema,
  WorkteamNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListWorkteamsRouter = t.router({
  postXAmzTargetSageMakerListWorkteams: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            ListWorkteamsSortByOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            WorkteamNameSchema,
            z
              .any()
              .meta({
                description:
                  "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListWorkteamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
