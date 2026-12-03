import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GroupNameTypeSchema,
  ListUsersInGroupResponseSchema,
  UserPoolIdTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
        ]),
        GroupName: v.intersect([
          GroupNameTypeSchema,
          v.pipe(v.any(), v.description('The name of the group.')),
        ]),
      }),
    )
    .output(ListUsersInGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
