import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTLSInspectionConfigurationRequestSchema,
  DescribeTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTLSInspectionConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTLSInspectionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
