import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListSharedProjectsOutputSchema,
  SharedResourceSortByTypeSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListSharedProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListSharedProjects',
    description:
      ' Gets a list of projects that are shared with other Amazon Web Services accounts or users. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.intersect([
          SharedResourceSortByTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The criterion to be used to list build projects shared with the current Amazon Web Services account or user. Valid values include: </p> <ul> <li> <p> <code>ARN</code>: List based on the ARN. </p> </li> <li> <p> <code>MODIFIED_TIME</code>: List based on when information about the shared project was last changed. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      sortOrder: v.optional(
        v.intersect([
          SortOrderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The order in which to list shared build projects. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List in ascending order.</p> </li> <li> <p> <code>DESCENDING</code>: List in descending order.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListSharedProjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
