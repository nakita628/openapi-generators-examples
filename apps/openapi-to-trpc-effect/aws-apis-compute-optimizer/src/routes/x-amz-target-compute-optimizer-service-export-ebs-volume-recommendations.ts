import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportEBSVolumeRecommendationsRequestSchema,
  ExportEBSVolumeRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(ExportEBSVolumeRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportEBSVolumeRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
