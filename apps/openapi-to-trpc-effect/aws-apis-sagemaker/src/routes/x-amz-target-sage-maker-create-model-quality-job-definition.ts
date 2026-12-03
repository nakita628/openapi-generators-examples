import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateModelQualityJobDefinitionRequestSchema,
  CreateModelQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateModelQualityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelQualityJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelQualityJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
