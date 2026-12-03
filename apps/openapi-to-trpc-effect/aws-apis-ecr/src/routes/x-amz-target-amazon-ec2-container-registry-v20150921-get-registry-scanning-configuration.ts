import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRegistryScanningConfigurationRequestSchema,
  GetRegistryScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(GetRegistryScanningConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetRegistryScanningConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
