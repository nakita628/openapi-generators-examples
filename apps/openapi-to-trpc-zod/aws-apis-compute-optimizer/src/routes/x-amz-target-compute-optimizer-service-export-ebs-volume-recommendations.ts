import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportEBSVolumeRecommendationsRequestSchema,
  ExportEBSVolumeRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendations: t.procedure
    .input(ExportEBSVolumeRecommendationsRequestSchema)
    .output(ExportEBSVolumeRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
