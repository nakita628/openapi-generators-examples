import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteUserPoolDomainRequestSchema,
  DeleteUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserPoolDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUserPoolDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
