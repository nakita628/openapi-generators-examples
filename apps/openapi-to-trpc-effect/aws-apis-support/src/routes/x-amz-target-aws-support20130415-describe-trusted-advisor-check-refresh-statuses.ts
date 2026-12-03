import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema,
  DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesRouter =
  t.router({
    postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeTrustedAdvisorCheckRefreshStatusesRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeTrustedAdvisorCheckRefreshStatusesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
