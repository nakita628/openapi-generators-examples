import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAppLaunchConfigurationRequestSchema,
  GetAppLaunchConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfigurationRouter = t.router(
  {
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppLaunchConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(GetAppLaunchConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetAppLaunchConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
