import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCapacityProviderRequestSchema,
  CreateCapacityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProviderRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProvider: t.procedure
    .input(CreateCapacityProviderRequestSchema)
    .output(CreateCapacityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
