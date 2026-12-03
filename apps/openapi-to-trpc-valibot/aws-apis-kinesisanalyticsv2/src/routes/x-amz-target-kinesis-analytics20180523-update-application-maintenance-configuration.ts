import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateApplicationMaintenanceConfigurationRequestSchema,
  UpdateApplicationMaintenanceConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfiguration: t.procedure
      .input(UpdateApplicationMaintenanceConfigurationRequestSchema)
      .output(UpdateApplicationMaintenanceConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
