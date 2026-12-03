import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTrustedAdvisorChecksRequestSchema,
  DescribeTrustedAdvisorChecksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecks: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTrustedAdvisorChecksRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTrustedAdvisorChecksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
