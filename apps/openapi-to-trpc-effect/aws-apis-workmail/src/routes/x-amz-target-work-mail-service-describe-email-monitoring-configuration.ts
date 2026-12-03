import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEmailMonitoringConfigurationRequestSchema,
  DescribeEmailMonitoringConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEmailMonitoringConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEmailMonitoringConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
