import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateContainerInstancesStateRequestSchema,
  UpdateContainerInstancesStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesState: t.procedure
      .input(UpdateContainerInstancesStateRequestSchema)
      .output(UpdateContainerInstancesStateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
