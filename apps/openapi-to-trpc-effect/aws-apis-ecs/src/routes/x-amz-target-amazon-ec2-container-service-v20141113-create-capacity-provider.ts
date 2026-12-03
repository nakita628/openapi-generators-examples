import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCapacityProviderRequestSchema,
  CreateCapacityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCapacityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCapacityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
