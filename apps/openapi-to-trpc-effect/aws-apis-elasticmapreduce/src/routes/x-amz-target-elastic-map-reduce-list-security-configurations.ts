import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSecurityConfigurationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListSecurityConfigurationsRouter = t.router({
  postXAmzTargetElasticMapReduceListSecurityConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Marker: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ListSecurityConfigurationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
