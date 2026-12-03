import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutEmailMonitoringConfigurationRequestSchema,
  PutEmailMonitoringConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutEmailMonitoringConfigurationRouter = t.router({
  postXAmzTargetWorkMailServicePutEmailMonitoringConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutEmailMonitoringConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(PutEmailMonitoringConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
