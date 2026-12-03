import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportECSServiceRecommendationsRequestSchema,
  ExportECSServiceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations: t.procedure
    .input(ExportECSServiceRecommendationsRequestSchema)
    .output(ExportECSServiceRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
