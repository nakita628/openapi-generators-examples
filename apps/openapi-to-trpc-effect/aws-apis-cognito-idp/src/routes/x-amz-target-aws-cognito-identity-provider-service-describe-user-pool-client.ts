import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeUserPoolClientRequestSchema,
  DescribeUserPoolClientResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClient: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserPoolClientRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserPoolClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
