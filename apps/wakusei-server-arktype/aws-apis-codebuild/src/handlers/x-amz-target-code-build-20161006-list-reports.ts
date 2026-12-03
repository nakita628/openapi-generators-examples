import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'sortOrder?': type(SortOrderTypeSchema).and(
        type('unknown').describe(
          '<p> Specifies the sort order for the list of returned reports. Valid values are: </p> <ul> <li> <p> <code>ASCENDING</code>: return reports in chronological order based on their creation date. </p> </li> <li> <p> <code>DESCENDING</code>: return reports in the reverse chronological order based on their creation date. </p> </li> </ul>',
        ),
      ),
      'filter?': type(ReportFilterSchema).and(
        type('unknown').describe(
          ' A <code>ReportFilter</code> object used to filter the returned reports. ',
        ),
      ),
    }),
  )
  .output(ListReportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
