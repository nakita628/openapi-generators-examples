import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSecurityConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSecurityConfigurationsRouter = t.router({
  postXAmzTargetAWSGlueGetSecurityConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSecurityConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
