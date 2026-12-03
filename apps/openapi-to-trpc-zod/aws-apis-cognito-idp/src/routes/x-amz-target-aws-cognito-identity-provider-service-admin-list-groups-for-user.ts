import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdminListGroupsForUserResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUser: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Username: z.intersection(
          UsernameTypeSchema,
          z.any().meta({ description: 'The username for the user.' }),
        ),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID for the user pool.' }),
        ),
      }),
    )
    .output(AdminListGroupsForUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
