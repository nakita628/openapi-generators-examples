import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportLambdaFunctionRecommendationsRequestSchema,
  ExportLambdaFunctionRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(ExportLambdaFunctionRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportLambdaFunctionRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
