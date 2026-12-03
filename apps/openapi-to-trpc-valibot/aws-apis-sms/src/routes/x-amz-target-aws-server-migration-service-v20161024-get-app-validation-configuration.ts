import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAppValidationConfigurationRequestSchema,
  GetAppValidationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration: t.procedure
      .input(GetAppValidationConfigurationRequestSchema)
      .output(GetAppValidationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
