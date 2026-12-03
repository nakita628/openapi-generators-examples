import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAppValidationConfigurationRequestSchema,
  DeleteAppValidationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration: t.procedure
      .input(DeleteAppValidationConfigurationRequestSchema)
      .output(DeleteAppValidationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
