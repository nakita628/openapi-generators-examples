import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEngagementRequestSchema, DescribeEngagementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDescribeEngagementRouter = t.router({
  postXAmzTargetSSMContactsDescribeEngagement: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEngagementRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEngagementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
