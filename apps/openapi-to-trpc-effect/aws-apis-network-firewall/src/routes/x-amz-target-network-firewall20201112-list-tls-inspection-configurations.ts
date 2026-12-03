import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTLSInspectionConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTLSInspectionConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
