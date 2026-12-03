import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCapacityProvidersRequestSchema,
  DescribeCapacityProvidersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProvidersRouter = t.router(
  {
    postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeCapacityProvidersRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeCapacityProvidersResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
