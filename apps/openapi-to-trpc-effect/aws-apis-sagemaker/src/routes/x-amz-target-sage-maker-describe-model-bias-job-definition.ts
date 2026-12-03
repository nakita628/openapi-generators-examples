import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeModelBiasJobDefinitionRequestSchema,
  DescribeModelBiasJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelBiasJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeModelBiasJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelBiasJobDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelBiasJobDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
