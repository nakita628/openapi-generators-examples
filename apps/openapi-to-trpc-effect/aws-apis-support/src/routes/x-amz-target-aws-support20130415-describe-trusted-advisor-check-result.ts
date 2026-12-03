import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTrustedAdvisorCheckResultRequestSchema,
  DescribeTrustedAdvisorCheckResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResult: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTrustedAdvisorCheckResultRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTrustedAdvisorCheckResultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
