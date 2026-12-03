import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListUserPoolClientsResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClients: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z
            .any()
            .meta({
              description:
                'The user pool ID for the user pool where you want to list user pool clients.',
            }),
        ),
      }),
    )
    .output(ListUserPoolClientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
