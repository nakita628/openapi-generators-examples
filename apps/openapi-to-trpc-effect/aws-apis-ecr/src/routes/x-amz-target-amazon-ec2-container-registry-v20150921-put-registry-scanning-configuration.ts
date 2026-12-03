import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRegistryScanningConfigurationRequestSchema,
  PutRegistryScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryScanningConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(PutRegistryScanningConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(PutRegistryScanningConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
