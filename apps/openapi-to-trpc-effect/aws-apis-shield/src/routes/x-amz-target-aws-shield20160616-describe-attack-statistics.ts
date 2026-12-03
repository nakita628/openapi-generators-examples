import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAttackStatisticsRequestSchema,
  DescribeAttackStatisticsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeAttackStatisticsRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeAttackStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAttackStatisticsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAttackStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
