import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPagesByEngagementResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPagesByEngagementRouter = t.router({
  postXAmzTargetSSMContactsListPagesByEngagement: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        EngagementId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the engagement.')),
        ]),
      }),
    )
    .output(ListPagesByEngagementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
