import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteTLSInspectionConfigurationRequestSchema,
  DeleteTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTLSInspectionConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTLSInspectionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
