import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCapacityProviderRequestSchema,
  UpdateCapacityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProviderRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCapacityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCapacityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
