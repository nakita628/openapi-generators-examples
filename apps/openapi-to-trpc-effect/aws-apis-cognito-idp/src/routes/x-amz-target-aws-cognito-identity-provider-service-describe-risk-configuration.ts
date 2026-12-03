import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRiskConfigurationRequestSchema,
  DescribeRiskConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfigurationRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeRiskConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRiskConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRiskConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
