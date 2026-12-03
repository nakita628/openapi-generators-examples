import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeReportCreationInputSchema,
  DescribeReportCreationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation: t.procedure
    .input(DescribeReportCreationInputSchema)
    .output(DescribeReportCreationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
