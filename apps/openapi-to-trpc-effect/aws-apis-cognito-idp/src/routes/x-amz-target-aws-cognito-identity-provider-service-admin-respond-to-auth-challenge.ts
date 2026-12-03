import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminRespondToAuthChallengeRequestSchema,
  AdminRespondToAuthChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeRouter =
  t.router({
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallenge: t.procedure
      .input(Schema.toStandardSchemaV1(AdminRespondToAuthChallengeRequestSchema))
      .output(Schema.toStandardSchemaV1(AdminRespondToAuthChallengeResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
