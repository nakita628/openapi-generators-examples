import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDataQualityJobDefinitionRequestSchema,
  DescribeDataQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDataQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeDataQualityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDataQualityJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDataQualityJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
