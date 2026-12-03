import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateUserPoolDomainRequestSchema,
  UpdateUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomain: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserPoolDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserPoolDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
