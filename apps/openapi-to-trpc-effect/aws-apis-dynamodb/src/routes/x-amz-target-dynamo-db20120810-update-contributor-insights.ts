import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateContributorInsightsInputSchema,
  UpdateContributorInsightsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateContributorInsights: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContributorInsightsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateContributorInsightsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
