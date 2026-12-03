import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterContainerInstanceRequestSchema,
  DeregisterContainerInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstanceRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstance: t.procedure
      .input(Schema.toStandardSchemaV1(DeregisterContainerInstanceRequestSchema))
      .output(Schema.toStandardSchemaV1(DeregisterContainerInstanceResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
