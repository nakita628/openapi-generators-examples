import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutAppValidationConfigurationRequestSchema,
  PutAppValidationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppValidationConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(PutAppValidationConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(PutAppValidationConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
