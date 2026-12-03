import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListUserPoolClientsResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        UserPoolId: v.intersect([
          UserPoolIdTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user pool ID for the user pool where you want to list user pool clients.',
            ),
          ),
        ]),
      }),
    )
    .output(ListUserPoolClientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
