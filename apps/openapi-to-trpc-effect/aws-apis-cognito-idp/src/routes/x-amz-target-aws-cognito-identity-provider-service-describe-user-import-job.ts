import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeUserImportJobRequestSchema,
  DescribeUserImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserImportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
