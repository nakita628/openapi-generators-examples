import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeReportDefinitionsResponseSchema } from '../components'

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    description: 'Lists the AWS Cost and Usage reports available to this account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(DescribeReportDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
