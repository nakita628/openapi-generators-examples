import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTrustedAdvisorCheckSummariesRequestSchema,
  DescribeTrustedAdvisorCheckSummariesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTrustedAdvisorCheckSummariesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTrustedAdvisorCheckSummariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
