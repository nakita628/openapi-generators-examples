import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUserPoolRequestSchema, DescribeUserPoolResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPool: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserPoolRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserPoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
