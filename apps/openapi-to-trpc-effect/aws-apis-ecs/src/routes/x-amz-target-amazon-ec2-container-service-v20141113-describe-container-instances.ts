import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeContainerInstancesRequestSchema,
  DescribeContainerInstancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstancesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstances: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeContainerInstancesRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeContainerInstancesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
