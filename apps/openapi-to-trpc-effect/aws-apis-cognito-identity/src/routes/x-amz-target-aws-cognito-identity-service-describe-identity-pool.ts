import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeIdentityPoolInputSchema, IdentityPoolSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPool: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeIdentityPoolInputSchema))
    .output(Schema.toStandardSchemaV1(IdentityPoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
