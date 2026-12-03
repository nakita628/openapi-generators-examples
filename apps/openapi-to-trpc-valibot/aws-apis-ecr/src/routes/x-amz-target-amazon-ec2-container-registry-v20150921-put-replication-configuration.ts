import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutReplicationConfigurationRequestSchema,
  PutReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration: t.procedure
      .input(PutReplicationConfigurationRequestSchema)
      .output(PutReplicationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
