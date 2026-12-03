import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListGroupsResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListGroupsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListGroups: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
        ]),
      }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
