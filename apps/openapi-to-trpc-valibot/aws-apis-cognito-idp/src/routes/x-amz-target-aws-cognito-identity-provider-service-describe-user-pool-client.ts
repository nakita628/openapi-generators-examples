import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeUserPoolClientRequestSchema,
  DescribeUserPoolClientResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClient: t.procedure
    .input(DescribeUserPoolClientRequestSchema)
    .output(DescribeUserPoolClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
