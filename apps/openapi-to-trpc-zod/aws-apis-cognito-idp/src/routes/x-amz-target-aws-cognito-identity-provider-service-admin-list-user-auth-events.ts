import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdminListUserAuthEventsResponseSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEvents: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        UserPoolId: z.intersection(
          UserPoolIdTypeSchema,
          z.any().meta({ description: 'The user pool ID.' }),
        ),
        Username: z.intersection(
          UsernameTypeSchema,
          z.any().meta({ description: 'The user pool username or an alias.' }),
        ),
      }),
    )
    .output(AdminListUserAuthEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
