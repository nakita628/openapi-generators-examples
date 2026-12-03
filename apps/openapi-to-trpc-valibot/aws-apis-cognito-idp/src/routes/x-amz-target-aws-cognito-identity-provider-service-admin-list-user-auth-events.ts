import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminListUserAuthEventsResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(v.any(), v.description('The user pool ID.')),
        ]),
        Username: v.intersect([
          UsernameTypeSchema,
          v.pipe(v.any(), v.description('The user pool username or an alias.')),
        ]),
      }),
    )
    .output(AdminListUserAuthEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
