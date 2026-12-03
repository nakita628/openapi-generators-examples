import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutImageScanningConfigurationRequestSchema,
  PutImageScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageScanningConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(PutImageScanningConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(PutImageScanningConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
