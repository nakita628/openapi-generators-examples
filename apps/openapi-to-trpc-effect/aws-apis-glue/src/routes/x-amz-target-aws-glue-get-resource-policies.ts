import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourcePoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetResourcePoliciesRouter = t.router({
  postXAmzTargetAWSGlueGetResourcePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResourcePoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
