import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns the projects that were created after a specified time.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns the projects that were created before a specified time.',
        ),
      ),
      'NameContains?': type(ProjectEntityNameSchema).and(
        type('unknown').describe(
          'A filter that returns the projects whose name contains a specified string.',
        ),
      ),
      'SortBy?': type(ProjectSortBySchema).and(
        type('unknown').describe(
          'The field by which to sort results. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(ProjectSortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
    }),
  )
  .output(ListProjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
