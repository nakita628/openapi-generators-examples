import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteFlowDefinitionRequestSchema,
  DeleteFlowDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteFlowDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteFlowDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFlowDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFlowDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
