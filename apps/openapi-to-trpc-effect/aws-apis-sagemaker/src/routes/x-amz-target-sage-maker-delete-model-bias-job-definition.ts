import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelBiasJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelBiasJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteModelBiasJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelBiasJobDefinitionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
