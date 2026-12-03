import { os } from '@orpc/server'
import {
  GetClusterSessionCredentialsInputSchema,
  GetClusterSessionCredentialsOutputSchema,
} from '../components'

export const postXAmzTargetElasticMapReduceGetClusterSessionCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
    description:
      'Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication.',
    successDescription: 'Success',
  })
  .input(GetClusterSessionCredentialsInputSchema)
  .output(GetClusterSessionCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
