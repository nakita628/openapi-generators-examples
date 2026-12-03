import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelExplainabilityJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteModelExplainabilityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelExplainabilityJobDefinitionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
