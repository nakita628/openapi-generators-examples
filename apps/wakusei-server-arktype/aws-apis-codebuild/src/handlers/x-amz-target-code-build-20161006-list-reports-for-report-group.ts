import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListReportsForReportGroupOutputSchema,
  ReportFilterSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListReportsForReportGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListReportsForReportGroup',
    description:
      ' Returns a list of ARNs for the reports that belong to a <code>ReportGroup</code>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      reportGroupArn: type(StringSchema).and(
        type('unknown').describe(
          ' The ARN of the report group for which you want to return report ARNs. ',
        ),
      ),
      'sortOrder?': type(SortOrderTypeSchema).and(
        type('unknown').describe(
          ' Use to specify whether the results are returned in ascending or descending order. ',
        ),
      ),
      'filter?': type(ReportFilterSchema).and(
        type('unknown').describe(
          ' A <code>ReportFilter</code> object used to filter the returned reports. ',
        ),
      ),
    }),
  )
  .output(ListReportsForReportGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
