import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRegistryScanningConfigurationRequestSchema,
  PutRegistryScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfiguration: t.procedure
      .input(PutRegistryScanningConfigurationRequestSchema)
      .output(PutRegistryScanningConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
