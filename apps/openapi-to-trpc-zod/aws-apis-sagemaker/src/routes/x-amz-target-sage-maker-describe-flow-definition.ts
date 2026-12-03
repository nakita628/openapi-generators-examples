import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFlowDefinitionRequestSchema,
  DescribeFlowDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeFlowDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeFlowDefinition: t.procedure
    .input(DescribeFlowDefinitionRequestSchema)
    .output(DescribeFlowDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
