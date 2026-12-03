import { os } from '@orpc/server'
import * as z from 'zod'
import { ListReportsOutputSchema, ReportFilterSchema, SortOrderTypeSchema } from '../components'

export const postXAmzTargetCodeBuild20161006ListReports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListReports',
    description:
      ' Returns a list of ARNs for the reports in the current Amazon Web Services account. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
