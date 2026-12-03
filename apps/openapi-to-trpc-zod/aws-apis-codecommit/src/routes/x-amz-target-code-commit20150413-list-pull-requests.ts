import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
