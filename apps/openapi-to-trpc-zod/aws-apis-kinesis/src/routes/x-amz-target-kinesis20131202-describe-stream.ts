import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeStreamOutputSchema, StreamARNSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStream: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        ExclusiveStartShardId: z.string().exactOptional(),
        StreamName: z
          .intersection(
            StreamNameSchema,
            z.any().meta({ description: 'The name of the stream to describe.' }),
          )
          .exactOptional(),
        StreamARN: z
          .intersection(StreamARNSchema, z.any().meta({ description: 'The ARN of the stream.' }))
          .exactOptional(),
      }),
    )
    .output(DescribeStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
