import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeContributorInsightsInputSchema,
  DescribeContributorInsightsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeContributorInsights: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeContributorInsightsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeContributorInsightsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
