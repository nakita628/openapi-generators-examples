import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListIdentityPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListIdentityPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListIdentityPools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListIdentityPoolsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
