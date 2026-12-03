import { os } from '@orpc/server'
import {
  DescribeSecurityConfigurationInputSchema,
  DescribeSecurityConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceDescribeSecurityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
    description:
      'Provides the details of a security configuration by returning the configuration JSON.',
    successDescription: 'Success',
  })
  .input(DescribeSecurityConfigurationInputSchema)
  .output(DescribeSecurityConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
