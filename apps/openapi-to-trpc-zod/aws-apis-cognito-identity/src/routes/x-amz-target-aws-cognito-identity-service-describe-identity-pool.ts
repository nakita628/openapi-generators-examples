import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeIdentityPoolInputSchema, IdentityPoolSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPool: t.procedure
    .input(DescribeIdentityPoolInputSchema)
    .output(IdentityPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
