import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
