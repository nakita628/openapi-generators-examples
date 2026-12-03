import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelQualityJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteModelQualityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelQualityJobDefinitionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
