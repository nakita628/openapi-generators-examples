import { os } from '@orpc/server'
import {
  DescribeGatewayInformationInputSchema,
  DescribeGatewayInformationOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeGatewayInformation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation',
    description:
      'Returns metadata about a gateway such as its name, network interfaces, configured time zone, and the state (whether the gateway is running or not). To specify which gateway to describe, use the Amazon Resource Name (ARN) of the gateway in your request.',
    successDescription: 'Success',
  })
  .input(DescribeGatewayInformationInputSchema)
  .output(DescribeGatewayInformationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
