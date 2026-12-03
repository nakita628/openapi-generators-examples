import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe(
          'The name of the repository for which you want to list pull requests.',
        ),
      ),
      'authorArn?': type(ArnSchema).and(
        type('unknown').describe(
          'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
        ),
      ),
      'pullRequestStatus?': type(PullRequestStatusEnumSchema).and(
        type('unknown').describe(
          'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
        ),
      ),
    }),
  )
  .output(ListPullRequestsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
