import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeAddressesResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    description:
      'Returns a specified number of <code>ADDRESS</code> objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(DescribeAddressesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
