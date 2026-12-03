import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAppValidationConfigurationRequestSchema,
  GetAppValidationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(GetAppValidationConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetAppValidationConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
