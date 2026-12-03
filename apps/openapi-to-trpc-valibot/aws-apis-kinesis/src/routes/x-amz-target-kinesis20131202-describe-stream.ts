import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeStreamOutputSchema, StreamARNSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStream: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          ExclusiveStartShardId: v.string(),
          StreamName: v.intersect([
            StreamNameSchema,
            v.pipe(v.any(), v.description('The name of the stream to describe.')),
          ]),
          StreamARN: v.intersect([
            StreamARNSchema,
            v.pipe(v.any(), v.description('The ARN of the stream.')),
          ]),
        }),
      ),
    )
    .output(DescribeStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
