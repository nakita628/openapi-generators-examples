import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateModelBiasJobDefinitionRequestSchema,
  CreateModelBiasJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelBiasJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateModelBiasJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelBiasJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelBiasJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
