import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(AddApplicationInputProcessingConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(AddApplicationInputProcessingConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
