import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEmailMonitoringConfigurationRequestSchema,
  DeleteEmailMonitoringConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEmailMonitoringConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEmailMonitoringConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
