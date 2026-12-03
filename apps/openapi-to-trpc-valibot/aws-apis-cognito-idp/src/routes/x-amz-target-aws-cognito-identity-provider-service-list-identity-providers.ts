import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListIdentityProvidersResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(v.any(), v.description('The user pool ID.')),
        ]),
      }),
    )
    .output(ListIdentityProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
