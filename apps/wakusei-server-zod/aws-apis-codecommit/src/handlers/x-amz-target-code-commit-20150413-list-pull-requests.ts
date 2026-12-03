import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  ListPullRequestsOutputSchema,
  PullRequestStatusEnumSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413ListPullRequests = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
    description:
      'Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      repositoryName: z.intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the repository for which you want to list pull requests.',
          }),
      ),
      authorArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
            }),
        )
        .exactOptional(),
      pullRequestStatus: z
        .intersection(
          PullRequestStatusEnumSchema,
          z
            .any()
            .meta({
              description:
                'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPullRequestsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
