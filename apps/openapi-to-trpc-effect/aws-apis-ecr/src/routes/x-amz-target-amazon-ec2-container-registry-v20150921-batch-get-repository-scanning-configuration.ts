import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetRepositoryScanningConfigurationRequestSchema,
  BatchGetRepositoryScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetRepositoryScanningConfiguration:
      t.procedure
        .input(Schema.toStandardSchemaV1(BatchGetRepositoryScanningConfigurationRequestSchema))
        .output(Schema.toStandardSchemaV1(BatchGetRepositoryScanningConfigurationResponseSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
