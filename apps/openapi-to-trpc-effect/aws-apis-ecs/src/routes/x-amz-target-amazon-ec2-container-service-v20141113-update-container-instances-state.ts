import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateContainerInstancesStateRequestSchema,
  UpdateContainerInstancesStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesStateRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesState: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateContainerInstancesStateRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateContainerInstancesStateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
