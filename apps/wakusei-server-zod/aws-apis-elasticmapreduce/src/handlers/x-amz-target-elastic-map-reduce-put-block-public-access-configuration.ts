import { os } from '@orpc/server'
import {
  PutBlockPublicAccessConfigurationInputSchema,
  PutBlockPublicAccessConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReducePutBlockPublicAccessConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
    description:
      'Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/configure-block-public-access.html">Configure Block Public Access for Amazon EMR</a> in the <i>Amazon EMR Management Guide</i>.',
    successDescription: 'Success',
  })
  .input(PutBlockPublicAccessConfigurationInputSchema)
  .output(PutBlockPublicAccessConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
