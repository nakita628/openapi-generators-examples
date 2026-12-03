import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFeatureGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerDeleteFeatureGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFeatureGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
