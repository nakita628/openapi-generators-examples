import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAppLaunchConfigurationRequestSchema,
  GetAppLaunchConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationRouter = t.router(
  {
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration: t.procedure
      .input(GetAppLaunchConfigurationRequestSchema)
      .output(GetAppLaunchConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
