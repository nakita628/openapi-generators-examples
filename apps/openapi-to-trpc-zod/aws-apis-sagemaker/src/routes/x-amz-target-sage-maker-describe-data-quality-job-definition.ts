import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDataQualityJobDefinitionRequestSchema,
  DescribeDataQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDataQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeDataQualityJobDefinition: t.procedure
    .input(DescribeDataQualityJobDefinitionRequestSchema)
    .output(DescribeDataQualityJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
