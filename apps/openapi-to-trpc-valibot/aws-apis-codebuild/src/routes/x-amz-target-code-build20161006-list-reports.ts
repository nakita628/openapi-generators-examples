import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListReportsOutputSchema, ReportFilterSchema, SortOrderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListReportsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListReports: t.procedure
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
                '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
              ),
            ),
          ]),
          filter: v.intersect([
            ReportFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                ' A <code>ReportFilter</code> object used to filter the returned reports. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListReportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
