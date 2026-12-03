import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStreamSummaryInputSchema, DescribeStreamSummaryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamSummaryRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStreamSummary: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStreamSummaryInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeStreamSummaryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
