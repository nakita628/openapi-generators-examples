import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeUserPoolDomainRequestSchema,
  DescribeUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain: t.procedure
    .input(DescribeUserPoolDomainRequestSchema)
    .output(DescribeUserPoolDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
