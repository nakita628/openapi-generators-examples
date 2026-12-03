import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResourceServersResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListResourceServersRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServers: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
        ]),
      }),
    )
    .output(ListResourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
