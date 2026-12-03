import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteApplicationInputProcessingConfigurationRequestSchema))
      .output(
        Schema.toStandardSchemaV1(DeleteApplicationInputProcessingConfigurationResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
