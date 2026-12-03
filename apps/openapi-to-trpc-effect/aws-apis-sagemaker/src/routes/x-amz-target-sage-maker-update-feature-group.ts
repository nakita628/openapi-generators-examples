import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFeatureGroupRequestSchema, UpdateFeatureGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerUpdateFeatureGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFeatureGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFeatureGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
