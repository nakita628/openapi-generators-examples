import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeUserPoolDomainRequestSchema,
  DescribeUserPoolDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserPoolDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserPoolDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
