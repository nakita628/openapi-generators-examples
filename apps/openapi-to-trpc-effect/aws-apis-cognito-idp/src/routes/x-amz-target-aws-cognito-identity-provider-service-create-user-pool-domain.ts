import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUserPoolDomainRequestSchema,
  CreateUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomain: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserPoolDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserPoolDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
