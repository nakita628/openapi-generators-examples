import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAppValidationConfigurationRequestSchema,
  PutAppValidationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration: t.procedure
      .input(PutAppValidationConfigurationRequestSchema)
      .output(PutAppValidationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
