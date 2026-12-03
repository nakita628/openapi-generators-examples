import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeResourceServerRequestSchema,
  DescribeResourceServerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeResourceServerRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeResourceServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
