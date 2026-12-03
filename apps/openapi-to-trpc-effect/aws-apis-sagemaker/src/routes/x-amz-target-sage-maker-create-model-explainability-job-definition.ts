import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateModelExplainabilityJobDefinitionRequestSchema,
  CreateModelExplainabilityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelExplainabilityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateModelExplainabilityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelExplainabilityJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelExplainabilityJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
