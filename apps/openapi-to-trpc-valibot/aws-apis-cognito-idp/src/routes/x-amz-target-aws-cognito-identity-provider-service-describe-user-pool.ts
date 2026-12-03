import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUserPoolRequestSchema, DescribeUserPoolResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPool: t.procedure
    .input(DescribeUserPoolRequestSchema)
    .output(DescribeUserPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
