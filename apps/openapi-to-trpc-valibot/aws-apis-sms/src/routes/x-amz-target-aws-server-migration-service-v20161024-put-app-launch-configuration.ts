import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAppLaunchConfigurationRequestSchema,
  PutAppLaunchConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationRouter = t.router(
  {
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration: t.procedure
      .input(PutAppLaunchConfigurationRequestSchema)
      .output(PutAppLaunchConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
