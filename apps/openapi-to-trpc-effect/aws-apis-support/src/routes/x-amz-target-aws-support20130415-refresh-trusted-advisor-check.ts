import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RefreshTrustedAdvisorCheckRequestSchema,
  RefreshTrustedAdvisorCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckRouter = t.router({
  postXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheck: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshTrustedAdvisorCheckRequestSchema))
    .output(Schema.toStandardSchemaV1(RefreshTrustedAdvisorCheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
