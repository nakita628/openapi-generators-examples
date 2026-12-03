import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEngagementRequestSchema, DescribeEngagementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDescribeEngagementRouter = t.router({
  postXAmzTargetSSMContactsDescribeEngagement: t.procedure
    .input(DescribeEngagementRequestSchema)
    .output(DescribeEngagementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
