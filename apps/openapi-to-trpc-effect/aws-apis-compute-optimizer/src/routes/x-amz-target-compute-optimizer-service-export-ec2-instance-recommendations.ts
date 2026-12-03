import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportEC2InstanceRecommendationsRequestSchema,
  ExportEC2InstanceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(ExportEC2InstanceRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportEC2InstanceRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
