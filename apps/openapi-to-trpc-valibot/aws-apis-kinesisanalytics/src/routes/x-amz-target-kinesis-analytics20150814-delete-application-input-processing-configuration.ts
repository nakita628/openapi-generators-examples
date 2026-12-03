import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfiguration: t.procedure
      .input(DeleteApplicationInputProcessingConfigurationRequestSchema)
      .output(DeleteApplicationInputProcessingConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
