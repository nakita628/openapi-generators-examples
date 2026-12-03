import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeModelExplainabilityJobDefinitionRequestSchema,
  DescribeModelExplainabilityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeModelExplainabilityJobDefinition: t.procedure
    .input(DescribeModelExplainabilityJobDefinitionRequestSchema)
    .output(DescribeModelExplainabilityJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
