import { os } from '@orpc/server'
import {
  DescribeConfigurationRecordersRequestSchema,
  DescribeConfigurationRecordersResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
    description:
      '<p>Returns the details for the specified configuration recorders. If the configuration recorder is not specified, this action returns the details for all configuration recorders associated with the account.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeConfigurationRecordersRequestSchema)
  .output(DescribeConfigurationRecordersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
