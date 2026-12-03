import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFeatureMetadataRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateFeatureMetadataRouter = t.router({
  postXAmzTargetSageMakerUpdateFeatureMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFeatureMetadataRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
