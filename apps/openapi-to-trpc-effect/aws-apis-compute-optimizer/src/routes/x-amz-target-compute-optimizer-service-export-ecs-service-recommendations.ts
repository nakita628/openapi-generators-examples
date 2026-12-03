import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportECSServiceRecommendationsRequestSchema,
  ExportECSServiceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(ExportECSServiceRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportECSServiceRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
