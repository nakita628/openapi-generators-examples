import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterTaskDefinitionRequestSchema,
  DeregisterTaskDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinitionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinition: t.procedure
    .input(DeregisterTaskDefinitionRequestSchema)
    .output(DeregisterTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
