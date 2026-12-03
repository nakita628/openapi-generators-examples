import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeModelQualityJobDefinitionRequestSchema,
  DescribeModelQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeModelQualityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelQualityJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelQualityJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
