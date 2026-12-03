import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterContainerInstanceRequestSchema,
  DeregisterContainerInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstance: t.procedure
      .input(DeregisterContainerInstanceRequestSchema)
      .output(DeregisterContainerInstanceResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
