import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeComponentConfigurationRecommendationRequestSchema,
  DescribeComponentConfigurationRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationRouter =
  t.router({
    postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeComponentConfigurationRecommendationRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeComponentConfigurationRecommendationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
