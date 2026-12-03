import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSecurityConfigurationRequestSchema,
  GetSecurityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSecurityConfigurationRouter = t.router({
  postXAmzTargetAWSGlueGetSecurityConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetSecurityConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSecurityConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
