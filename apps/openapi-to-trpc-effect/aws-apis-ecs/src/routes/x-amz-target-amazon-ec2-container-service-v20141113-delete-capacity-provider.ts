import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCapacityProviderRequestSchema,
  DeleteCapacityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProviderRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCapacityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCapacityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
