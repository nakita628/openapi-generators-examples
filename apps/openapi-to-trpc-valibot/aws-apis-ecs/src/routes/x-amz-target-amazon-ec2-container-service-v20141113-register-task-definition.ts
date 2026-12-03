import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterTaskDefinitionRequestSchema,
  RegisterTaskDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinitionRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinition: t.procedure
    .input(RegisterTaskDefinitionRequestSchema)
    .output(RegisterTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
