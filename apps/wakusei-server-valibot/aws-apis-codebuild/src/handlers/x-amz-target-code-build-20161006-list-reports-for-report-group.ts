import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      reportGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' The ARN of the report group for which you want to return report ARNs. '),
        ),
      ]),
      sortOrder: v.optional(
        v.intersect([
          SortOrderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Use to specify whether the results are returned in ascending or descending order. ',
            ),
          ),
        ]),
      ),
      filter: v.optional(
        v.intersect([
          ReportFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <code>ReportFilter</code> object used to filter the returned reports. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListReportsForReportGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
