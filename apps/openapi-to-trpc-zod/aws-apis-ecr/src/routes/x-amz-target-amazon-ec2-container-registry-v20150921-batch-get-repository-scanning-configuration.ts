import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetRepositoryScanningConfigurationRequestSchema,
  BatchGetRepositoryScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration:
      t.procedure
        .input(BatchGetRepositoryScanningConfigurationRequestSchema)
        .output(BatchGetRepositoryScanningConfigurationResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
