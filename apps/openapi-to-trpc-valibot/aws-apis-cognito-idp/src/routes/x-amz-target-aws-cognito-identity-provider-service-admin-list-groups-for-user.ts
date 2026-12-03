import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminListGroupsForUserResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Username: v.intersect([
          UsernameTypeSchema,
          v.pipe(v.any(), v.description('The username for the user.')),
        ]),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(v.any(), v.description('The user pool ID for the user pool.')),
        ]),
      }),
    )
    .output(AdminListGroupsForUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
