import { os } from '@orpc/server'
import {
  CreateSecurityConfigurationInputSchema,
  CreateSecurityConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceCreateSecurityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
    description:
      'Creates a security configuration, which is stored in the service and can be specified when a cluster is created.',
    successDescription: 'Success',
  })
  .input(CreateSecurityConfigurationInputSchema)
  .output(CreateSecurityConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
