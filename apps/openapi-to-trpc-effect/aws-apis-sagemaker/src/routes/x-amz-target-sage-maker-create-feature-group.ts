import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFeatureGroupRequestSchema, CreateFeatureGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerCreateFeatureGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFeatureGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFeatureGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
