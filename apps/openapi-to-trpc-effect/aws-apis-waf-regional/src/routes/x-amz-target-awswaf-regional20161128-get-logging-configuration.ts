import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
