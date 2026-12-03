import { os } from '@orpc/server'
import {
  DeleteSecurityConfigurationInputSchema,
  DeleteSecurityConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceDeleteSecurityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
    description: 'Deletes a security configuration.',
    successDescription: 'Success',
  })
  .input(DeleteSecurityConfigurationInputSchema)
  .output(DeleteSecurityConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
