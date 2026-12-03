import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTaskDefinitionRequestSchema,
  DescribeTaskDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinitionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition: t.procedure
    .input(DescribeTaskDefinitionRequestSchema)
    .output(DescribeTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
