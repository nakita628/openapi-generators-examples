import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLoggingConfigurationRequestSchema,
  DescribeLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
