import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GroupNameTypeSchema,
  ListUsersInGroupResponseSchema,
  UserPoolIdTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroup: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
        GroupName: z.intersection(
          GroupNameTypeSchema,
          z.any().meta({ description: 'The name of the group.' }),
        ),
      }),
    )
    .output(ListUsersInGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
