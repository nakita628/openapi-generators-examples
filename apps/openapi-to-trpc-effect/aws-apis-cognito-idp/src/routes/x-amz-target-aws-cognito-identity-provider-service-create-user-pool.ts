import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserPoolRequestSchema, CreateUserPoolResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPool: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserPoolRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserPoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
