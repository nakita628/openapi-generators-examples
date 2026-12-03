import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTimeToLiveInputSchema, DescribeTimeToLiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeTimeToLiveRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeTimeToLive: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTimeToLiveInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeTimeToLiveOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
