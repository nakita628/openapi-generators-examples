import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateUserPoolDomainRequestSchema,
  UpdateUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomain: t.procedure
    .input(UpdateUserPoolDomainRequestSchema)
    .output(UpdateUserPoolDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
