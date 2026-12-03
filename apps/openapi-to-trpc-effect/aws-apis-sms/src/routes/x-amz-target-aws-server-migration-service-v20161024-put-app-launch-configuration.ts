import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutAppLaunchConfigurationRequestSchema,
  PutAppLaunchConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfigurationRouter = t.router(
  {
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppLaunchConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(PutAppLaunchConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(PutAppLaunchConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
