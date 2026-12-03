import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSecurityPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListSecurityPoliciesRouter = t.router({
  postXAmzTargetTransferServiceListSecurityPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSecurityPoliciesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
