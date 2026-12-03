import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStreamInputSchema, DescribeStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810DescribeStreamRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810DescribeStream: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStreamInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
