import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFlowDefinitionRequestSchema,
  DescribeFlowDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeFlowDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeFlowDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFlowDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFlowDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
