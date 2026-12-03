import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeKinesisStreamingDestinationInputSchema,
  DescribeKinesisStreamingDestinationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeKinesisStreamingDestinationInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeKinesisStreamingDestinationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
