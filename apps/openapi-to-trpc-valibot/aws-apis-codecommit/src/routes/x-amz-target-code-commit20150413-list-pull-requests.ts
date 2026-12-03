import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  ListPullRequestsOutputSchema,
  PullRequestStatusEnumSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListPullRequestsRouter = t.router({
  postXAmzTargetCodeCommit20150413ListPullRequests: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository for which you want to list pull requests.'),
          ),
        ]),
        authorArn: v.optional(
          v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
              ),
            ),
          ]),
        ),
        pullRequestStatus: v.optional(
          v.intersect([
            PullRequestStatusEnumSchema,
            v.pipe(
              v.any(),
              v.description(
                'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListPullRequestsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
