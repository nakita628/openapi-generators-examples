import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeAddressesResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    description:
      'Returns a specified number of <code>ADDRESS</code> objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(DescribeAddressesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
