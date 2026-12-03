import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeReportCreationInputSchema,
  DescribeReportCreationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeReportCreationInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeReportCreationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
