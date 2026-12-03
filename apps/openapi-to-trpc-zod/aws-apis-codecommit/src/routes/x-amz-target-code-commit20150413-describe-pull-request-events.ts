import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  DescribePullRequestEventsOutputSchema,
  PullRequestEventTypeSchema,
  PullRequestIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DescribePullRequestEventsRouter = t.router({
  postXAmzTargetCodeCommit20150413DescribePullRequestEvents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        pullRequestId: z.intersection(
          PullRequestIdSchema,
          z
            .any()
            .meta({
              description:
                'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
            }),
        ),
        pullRequestEventType: z
          .intersection(
            PullRequestEventTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. The pull request event type about which you want to return information.',
              }),
          )
          .exactOptional(),
        actorArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePullRequestEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
