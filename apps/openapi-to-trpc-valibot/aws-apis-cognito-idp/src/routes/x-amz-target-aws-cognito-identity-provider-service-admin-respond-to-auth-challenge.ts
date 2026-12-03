import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminRespondToAuthChallengeRequestSchema,
  AdminRespondToAuthChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallenge: t.procedure
      .input(AdminRespondToAuthChallengeRequestSchema)
      .output(AdminRespondToAuthChallengeResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
