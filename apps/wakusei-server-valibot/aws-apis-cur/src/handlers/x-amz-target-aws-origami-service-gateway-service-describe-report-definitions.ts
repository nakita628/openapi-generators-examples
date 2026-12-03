import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeReportDefinitionsResponseSchema } from '../components'

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    description: 'Lists the AWS Cost and Usage reports available to this account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(DescribeReportDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
