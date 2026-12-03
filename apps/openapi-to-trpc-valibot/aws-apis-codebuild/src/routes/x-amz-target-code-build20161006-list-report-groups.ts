import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListReportGroupsOutputSchema,
  ReportGroupSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListReportGroupsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListReportGroups: t.procedure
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
                ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
              ),
            ),
          ]),
          sortBy: v.intersect([
            ReportGroupSortByTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListReportGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
