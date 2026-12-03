import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            ListWorkteamsSortByOptionsSchema,
            v.pipe(
              v.any(),
              v.description(
                'The field to sort results by. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Ascending</code>.'),
            ),
          ]),
          NameContains: v.intersect([
            WorkteamNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListWorkteamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
