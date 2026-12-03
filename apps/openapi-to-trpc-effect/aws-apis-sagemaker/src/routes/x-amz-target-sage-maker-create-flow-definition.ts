import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFlowDefinitionRequestSchema,
  CreateFlowDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateFlowDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateFlowDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFlowDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFlowDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
