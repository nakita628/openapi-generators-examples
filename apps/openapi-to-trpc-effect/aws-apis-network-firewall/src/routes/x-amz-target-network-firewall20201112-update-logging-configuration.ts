import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLoggingConfigurationRequestSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLoggingConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLoggingConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
