import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeIdentityProviderRequestSchema,
  DescribeIdentityProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeIdentityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeIdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
