import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataQualityJobDefinitionRequestSchema,
  CreateDataQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateDataQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateDataQualityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataQualityJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDataQualityJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
