import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDiscoverySummaryRequestSchema, GetDiscoverySummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummaryRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101GetDiscoverySummary: t.procedure
    .input(Schema.toStandardSchemaV1(GetDiscoverySummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDiscoverySummaryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
