import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20190729GetLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
