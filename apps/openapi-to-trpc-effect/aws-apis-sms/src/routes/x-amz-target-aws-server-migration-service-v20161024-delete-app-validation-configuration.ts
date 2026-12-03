import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAppValidationConfigurationRequestSchema,
  DeleteAppValidationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppValidationConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteAppValidationConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteAppValidationConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
