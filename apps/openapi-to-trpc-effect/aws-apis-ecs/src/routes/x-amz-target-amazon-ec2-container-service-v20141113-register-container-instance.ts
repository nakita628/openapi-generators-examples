import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterContainerInstanceRequestSchema,
  RegisterContainerInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstanceRouter = t.router(
  {
    postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstance: t.procedure
      .input(Schema.toStandardSchemaV1(RegisterContainerInstanceRequestSchema))
      .output(Schema.toStandardSchemaV1(RegisterContainerInstanceResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
