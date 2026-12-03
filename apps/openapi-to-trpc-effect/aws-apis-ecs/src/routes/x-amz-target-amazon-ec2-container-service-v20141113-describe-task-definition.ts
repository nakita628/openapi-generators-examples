import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTaskDefinitionRequestSchema,
  DescribeTaskDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTaskDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTaskDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
