import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateTLSInspectionConfigurationRequestSchema,
  UpdateTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTLSInspectionConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTLSInspectionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
