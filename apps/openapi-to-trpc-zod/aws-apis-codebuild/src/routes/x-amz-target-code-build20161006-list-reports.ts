import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListReportsOutputSchema, ReportFilterSchema, SortOrderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListReportsRouter = t.router({
  postXAmzTargetCodeBuild20161006ListReports: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            ReportFilterSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>ReportFilter</code> object used to filter the returned reports. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReportsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
