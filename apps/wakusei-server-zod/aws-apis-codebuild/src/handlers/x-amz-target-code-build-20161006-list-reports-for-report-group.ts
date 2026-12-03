import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      reportGroupArn: z.intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: ' The ARN of the report group for which you want to return report ARNs. ',
          }),
      ),
      sortOrder: z
        .intersection(
          SortOrderTypeSchema,
          z
            .any()
            .meta({
              description:
                ' Use to specify whether the results are returned in ascending or descending order. ',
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
  .output(ListReportsForReportGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
