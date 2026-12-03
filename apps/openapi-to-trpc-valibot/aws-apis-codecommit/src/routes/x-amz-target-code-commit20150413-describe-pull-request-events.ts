import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        pullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
            ),
          ),
        ]),
        pullRequestEventType: v.optional(
          v.intersect([
            PullRequestEventTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Optional. The pull request event type about which you want to return information.',
              ),
            ),
          ]),
        ),
        actorArn: v.optional(
          v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribePullRequestEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
