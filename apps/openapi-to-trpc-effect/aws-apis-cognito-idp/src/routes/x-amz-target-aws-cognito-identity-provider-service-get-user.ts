import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetUserRequestSchema, GetUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetUserRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUser: t.procedure
    .input(Schema.toStandardSchemaV1(GetUserRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
