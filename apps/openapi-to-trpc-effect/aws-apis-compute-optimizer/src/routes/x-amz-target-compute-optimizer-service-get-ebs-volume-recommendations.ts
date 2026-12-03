import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEBSVolumeRecommendationsRequestSchema,
  GetEBSVolumeRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(GetEBSVolumeRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEBSVolumeRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
