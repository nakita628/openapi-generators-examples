import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20150824GetLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
