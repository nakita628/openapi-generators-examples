import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
