import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListProjectsOutputSchema,
  ProjectEntityNameSchema,
  ProjectSortBySchema,
  ProjectSortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListProjects',
    description: 'Gets a list of the projects in an Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the projects that were created after a specified time.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the projects that were created before a specified time.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          ProjectEntityNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the projects whose name contains a specified string.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ProjectSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field by which to sort results. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          ProjectSortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListProjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
