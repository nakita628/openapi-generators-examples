import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListSharedReportGroupsOutputSchema,
  SharedResourceSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListSharedReportGroupsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListSharedReportGroups: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          sortOrder: v.intersect([
            SortOrderTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The order in which to list shared report groups. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
              ),
            ),
          ]),
          sortBy: v.intersect([
            SharedResourceSortByTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p> The criterion to be used to list report groups shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared report group was last changed. </p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListSharedReportGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
