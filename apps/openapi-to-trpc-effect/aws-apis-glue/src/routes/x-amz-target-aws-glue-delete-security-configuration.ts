import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSecurityConfigurationRequestSchema,
  DeleteSecurityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSecurityConfigurationRouter = t.router({
  postXAmzTargetAWSGlueDeleteSecurityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSecurityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSecurityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
