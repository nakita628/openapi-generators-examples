import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportLambdaFunctionRecommendationsRequestSchema,
  ExportLambdaFunctionRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendations: t.procedure
    .input(ExportLambdaFunctionRecommendationsRequestSchema)
    .output(ExportLambdaFunctionRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
