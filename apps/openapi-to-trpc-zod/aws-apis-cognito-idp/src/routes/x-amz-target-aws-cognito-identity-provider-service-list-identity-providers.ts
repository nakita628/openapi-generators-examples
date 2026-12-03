import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListIdentityProvidersResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProviders: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID.' }),
        ),
      }),
    )
    .output(ListIdentityProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
