import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InitiateAuthRequestSchema, InitiateAuthResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuth: t.procedure
    .input(Schema.toStandardSchemaV1(InitiateAuthRequestSchema))
    .output(Schema.toStandardSchemaV1(InitiateAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
