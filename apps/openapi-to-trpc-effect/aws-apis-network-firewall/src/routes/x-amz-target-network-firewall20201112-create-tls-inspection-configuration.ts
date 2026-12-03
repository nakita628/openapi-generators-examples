import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTLSInspectionConfigurationRequestSchema,
  CreateTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTLSInspectionConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTLSInspectionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
