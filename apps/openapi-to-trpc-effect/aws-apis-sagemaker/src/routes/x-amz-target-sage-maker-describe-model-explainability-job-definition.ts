import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeModelExplainabilityJobDefinitionRequestSchema,
  DescribeModelExplainabilityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeModelExplainabilityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelExplainabilityJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelExplainabilityJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
