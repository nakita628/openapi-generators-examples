import { os } from '@orpc/server'
import {
  DescribeConditionalForwardersRequestSchema,
  DescribeConditionalForwardersResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DescribeConditionalForwarders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
    description:
      '<p>Obtains information about the conditional forwarders for this account.</p> <p>If no input parameters are provided for RemoteDomainNames, this request describes all conditional forwarders for the specified directory ID.</p>',
    successDescription: 'Success',
  })
  .input(DescribeConditionalForwardersRequestSchema)
  .output(DescribeConditionalForwardersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
