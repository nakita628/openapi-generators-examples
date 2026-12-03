import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListReportGroupsOutputSchema,
  ReportGroupSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListReportGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListReportGroups',
    description:
      ' Gets a list ARNs for the report groups in the current Amazon Web Services account. ',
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
                ' Used to specify the order to sort the list of returned report groups. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>. ',
            }),
        )
        .exactOptional(),
      sortBy: z
        .intersection(
          ReportGroupSortByTypeSchema,
          z
            .any()
            .meta({
              description:
                "<p> The criterion to be used to list build report groups. Valid values include: </p> <ul> <li> <p> <code>CREATED_TIME</code>: List based on when each report group was created.</p> </li> <li> <p> <code>LAST_MODIFIED_TIME</code>: List based on when each report group was last changed.</p> </li> <li> <p> <code>NAME</code>: List based on each report group's name.</p> </li> </ul>",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListReportGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
