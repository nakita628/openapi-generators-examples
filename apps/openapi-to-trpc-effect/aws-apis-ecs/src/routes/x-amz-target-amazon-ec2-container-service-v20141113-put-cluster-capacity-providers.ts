import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutClusterCapacityProvidersRequestSchema,
  PutClusterCapacityProvidersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProvidersRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProviders: t.procedure
      .input(Schema.toStandardSchemaV1(PutClusterCapacityProvidersRequestSchema))
      .output(Schema.toStandardSchemaV1(PutClusterCapacityProvidersResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
