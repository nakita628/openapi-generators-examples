import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUserPoolClientRequestSchema,
  CreateUserPoolClientResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClient: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserPoolClientRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserPoolClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
