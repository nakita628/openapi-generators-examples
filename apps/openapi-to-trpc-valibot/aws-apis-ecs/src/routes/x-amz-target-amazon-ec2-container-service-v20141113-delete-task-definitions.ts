import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteTaskDefinitionsRequestSchema,
  DeleteTaskDefinitionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitionsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitions: t.procedure
    .input(DeleteTaskDefinitionsRequestSchema)
    .output(DeleteTaskDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
