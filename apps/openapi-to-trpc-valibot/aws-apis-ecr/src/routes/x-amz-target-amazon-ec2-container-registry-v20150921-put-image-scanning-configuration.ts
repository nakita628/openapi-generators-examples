import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutImageScanningConfigurationRequestSchema,
  PutImageScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfiguration: t.procedure
      .input(PutImageScanningConfigurationRequestSchema)
      .output(PutImageScanningConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
