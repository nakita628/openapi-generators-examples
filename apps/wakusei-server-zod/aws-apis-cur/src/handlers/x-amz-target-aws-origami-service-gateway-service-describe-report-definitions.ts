import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeReportDefinitionsResponseSchema } from '../components'

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    description: 'Lists the AWS Cost and Usage reports available to this account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(DescribeReportDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
