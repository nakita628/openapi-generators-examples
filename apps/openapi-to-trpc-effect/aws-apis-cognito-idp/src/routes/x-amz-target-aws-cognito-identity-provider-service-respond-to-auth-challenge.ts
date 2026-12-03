import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RespondToAuthChallengeRequestSchema,
  RespondToAuthChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallenge: t.procedure
    .input(Schema.toStandardSchemaV1(RespondToAuthChallengeRequestSchema))
    .output(Schema.toStandardSchemaV1(RespondToAuthChallengeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
