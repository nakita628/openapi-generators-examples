import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeIdentityProviderRequestSchema,
  DescribeIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider: t.procedure
    .input(DescribeIdentityProviderRequestSchema)
    .output(DescribeIdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
