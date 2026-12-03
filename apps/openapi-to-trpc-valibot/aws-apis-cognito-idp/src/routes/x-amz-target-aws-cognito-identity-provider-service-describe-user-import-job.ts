import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeUserImportJobRequestSchema,
  DescribeUserImportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJobRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserImportJob: t.procedure
    .input(DescribeUserImportJobRequestSchema)
    .output(DescribeUserImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
