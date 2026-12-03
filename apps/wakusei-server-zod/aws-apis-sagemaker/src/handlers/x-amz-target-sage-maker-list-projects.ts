import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the projects that were created after a specified time.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the projects that were created before a specified time.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          ProjectEntityNameSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns the projects whose name contains a specified string.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ProjectSortBySchema,
          z
            .any()
            .meta({
              description:
                'The field by which to sort results. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          ProjectSortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListProjectsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
