import { os } from '@orpc/server'
import { DescribeAddressRequestSchema, DescribeAddressResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddress = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
    description:
      'Takes an <code>AddressId</code> and returns specific details about that address in the form of an <code>Address</code> object.',
    successDescription: 'Success',
  })
  .input(DescribeAddressRequestSchema)
  .output(DescribeAddressResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
