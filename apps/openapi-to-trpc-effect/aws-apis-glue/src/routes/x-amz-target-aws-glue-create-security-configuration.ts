import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSecurityConfigurationRequestSchema,
  CreateSecurityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateSecurityConfigurationRouter = t.router({
  postXAmzTargetAWSGlueCreateSecurityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSecurityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSecurityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
