import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResourceServersResponseSchema, UserPoolIdTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListResourceServersRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
      }),
    )
    .output(ListResourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
