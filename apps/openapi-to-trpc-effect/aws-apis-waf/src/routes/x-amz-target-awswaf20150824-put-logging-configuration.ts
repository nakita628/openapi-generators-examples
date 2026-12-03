import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutLoggingConfigurationRequestSchema,
  PutLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824PutLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20150824PutLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
