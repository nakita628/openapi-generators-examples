import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfiguration: t.procedure
      .input(AddApplicationInputProcessingConfigurationRequestSchema)
      .output(AddApplicationInputProcessingConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
