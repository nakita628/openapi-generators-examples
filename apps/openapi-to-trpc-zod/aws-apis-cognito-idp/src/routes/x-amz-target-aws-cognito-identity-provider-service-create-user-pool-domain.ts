import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateUserPoolDomainRequestSchema,
  CreateUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomain: t.procedure
    .input(CreateUserPoolDomainRequestSchema)
    .output(CreateUserPoolDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
