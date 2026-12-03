import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAppLaunchConfigurationRequestSchema,
  DeleteAppLaunchConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppLaunchConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteAppLaunchConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteAppLaunchConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
